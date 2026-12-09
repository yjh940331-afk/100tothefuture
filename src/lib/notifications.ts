import type { BookingStatus } from "./types";
import { getSupabaseAdmin } from "./supabase";
import { SITE_URL } from "./site";

type NotificationChannel = "webhook" | "sms" | "push";
type RecipientType = "admin" | "customer" | "pro";

type NotificationPayload = {
  eventType: string;
  channel: NotificationChannel;
  recipientType: RecipientType;
  recipientPhone?: string | null;
  title: string;
  content: string;
  data: Record<string, unknown>;
};

export type AdminAlimtalkStatus = {
  enabled: boolean;
  ready: boolean;
  recipientCount: number;
  fallbackSms: boolean;
  missing: string[];
};

function normalizePhone(value?: string | null): string {
  return (value ?? "").replace(/\D/g, "");
}

function parseAdminPhones(): string[] {
  const raw = process.env.ADMIN_NOTIFICATION_PHONE ?? "";
  return Array.from(
    new Set(
      raw
        .split(",")
        .map((item) => normalizePhone(item))
        .filter((phone) => phone.length >= 9),
    ),
  );
}

function clipText(value: string | null | undefined, max: number): string {
  const cleaned = (value ?? "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "-";
  return cleaned.length > max ? `${cleaned.slice(0, max - 1)}…` : cleaned;
}

function isSmsEnabled() {
  return (
    process.env.SMS_NOTIFICATIONS_ENABLED === "true" &&
    Boolean(process.env.SOLAPI_API_KEY) &&
    Boolean(process.env.SOLAPI_API_SECRET) &&
    Boolean(process.env.SOLAPI_SENDER)
  );
}

function resolveAdminAlimtalkTemplateId(
  kind: "booking" | "lesson_request" | "instructor_application" | "test",
): string | undefined {
  const specific =
    kind === "booking"
      ? process.env.SOLAPI_KAKAO_ADMIN_BOOKING_TEMPLATE_ID
      : kind === "lesson_request"
        ? process.env.SOLAPI_KAKAO_ADMIN_REQUEST_TEMPLATE_ID
        : kind === "instructor_application"
          ? process.env.SOLAPI_KAKAO_ADMIN_APPLICATION_TEMPLATE_ID
          : undefined;
  return (
    specific?.trim() ||
    process.env.SOLAPI_KAKAO_ADMIN_TEMPLATE_ID?.trim() ||
    undefined
  );
}

export function getAdminAlimtalkStatus(): AdminAlimtalkStatus {
  const enabled = process.env.KAKAO_ALIMTALK_ENABLED === "true";
  const phones = parseAdminPhones();
  const missing: string[] = [];

  if (!enabled) missing.push("KAKAO_ALIMTALK_ENABLED=true");
  if (phones.length === 0) missing.push("ADMIN_NOTIFICATION_PHONE");
  if (!process.env.SOLAPI_API_KEY) missing.push("SOLAPI_API_KEY");
  if (!process.env.SOLAPI_API_SECRET) missing.push("SOLAPI_API_SECRET");
  if (!process.env.SOLAPI_KAKAO_PF_ID) missing.push("SOLAPI_KAKAO_PF_ID");
  if (
    !process.env.SOLAPI_KAKAO_ADMIN_TEMPLATE_ID &&
    !process.env.SOLAPI_KAKAO_ADMIN_BOOKING_TEMPLATE_ID
  ) {
    missing.push("SOLAPI_KAKAO_ADMIN_TEMPLATE_ID");
  }

  return {
    enabled,
    ready: missing.length === 0,
    recipientCount: phones.length,
    fallbackSms: Boolean(normalizePhone(process.env.SOLAPI_SENDER)),
    missing,
  };
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256Hex(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message),
  );
  return bytesToHex(new Uint8Array(signature));
}

function randomSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

async function logNotification(
  payload: NotificationPayload,
  status: "skipped" | "sent" | "failed",
  extra: {
    provider?: string;
    providerMessageId?: string | null;
    error?: string | null;
  } = {},
) {
  const sb = getSupabaseAdmin();
  if (!sb) return;

  try {
    await sb.from("notification_logs").insert({
      event_type: payload.eventType,
      channel: payload.channel,
      recipient_type: payload.recipientType,
      recipient_phone: payload.recipientPhone
        ? normalizePhone(payload.recipientPhone)
        : null,
      title: payload.title,
      content: payload.content,
      status,
      provider: extra.provider ?? null,
      provider_message_id: extra.providerMessageId ?? null,
      error_message: extra.error ?? null,
      payload: payload.data,
    });
  } catch (error) {
    console.error("Notification log failed", error);
  }
}

async function sendWebhook(payload: NotificationPayload) {
  const webhookUrl = process.env.ADMIN_NOTIFICATION_WEBHOOK_URL;
  if (!webhookUrl) {
    await logNotification(payload, "skipped", { provider: "webhook" });
    return;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: payload.eventType,
        title: payload.title,
        text: payload.content,
        content: payload.content,
        data: payload.data,
      }),
    });
    if (!res.ok) throw new Error(`Webhook failed with ${res.status}`);
    await logNotification(payload, "sent", { provider: "webhook" });
  } catch (error) {
    await logNotification(payload, "failed", {
      provider: "webhook",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

async function buildSolapiAuthHeader(apiKey: string, apiSecret: string) {
  const date = new Date().toISOString();
  const salt = randomSalt();
  const signature = await hmacSha256Hex(apiSecret, date + salt);
  return `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`;
}

async function sendSolapiSms(payload: NotificationPayload) {
  const to = normalizePhone(payload.recipientPhone);
  const from = normalizePhone(process.env.SOLAPI_SENDER);
  const apiKey = process.env.SOLAPI_API_KEY;
  const apiSecret = process.env.SOLAPI_API_SECRET;

  if (!to || !from || !apiKey || !apiSecret || !isSmsEnabled()) {
    await logNotification(payload, "skipped", { provider: "solapi" });
    return;
  }

  try {
    const authorization = await buildSolapiAuthHeader(apiKey, apiSecret);
    const res = await fetch("https://api.solapi.com/messages/v4/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authorization,
      },
      body: JSON.stringify({
        message: {
          to,
          from,
          text: payload.content,
          type: payload.content.length > 45 ? "LMS" : "SMS",
        },
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok)
      throw new Error(
        data?.errorMessage ||
          data?.message ||
          `Solapi failed with ${res.status}`,
      );
    await logNotification(payload, "sent", {
      provider: "solapi",
      providerMessageId: data?.messageId ?? data?.groupId ?? null,
    });
  } catch (error) {
    await logNotification(payload, "failed", {
      provider: "solapi",
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

type AdminAlimtalkSendInput = {
  kind: "booking" | "lesson_request" | "instructor_application" | "test";
  eventType: string;
  categoryLabel: string;
  applicantName: string;
  applicantPhone: string;
  summary: string;
  content: string;
  data: Record<string, unknown>;
};

async function sendAdminAlimtalk(input: AdminAlimtalkSendInput): Promise<{
  ok: boolean;
  sent: number;
  skipped?: boolean;
  error?: string;
}> {
  const status = getAdminAlimtalkStatus();
  const phones = parseAdminPhones();
  const apiKey = process.env.SOLAPI_API_KEY?.trim();
  const apiSecret = process.env.SOLAPI_API_SECRET?.trim();
  const pfId = process.env.SOLAPI_KAKAO_PF_ID?.trim();
  const templateId = resolveAdminAlimtalkTemplateId(input.kind);
  const from = normalizePhone(process.env.SOLAPI_SENDER);

  if (
    !status.enabled ||
    phones.length === 0 ||
    !apiKey ||
    !apiSecret ||
    !pfId ||
    !templateId
  ) {
    await logNotification(
      {
        eventType: input.eventType,
        channel: "sms",
        recipientType: "admin",
        recipientPhone: phones[0] ?? null,
        title: input.categoryLabel,
        content: input.content,
        data: { ...input.data, missing: status.missing },
      },
      "skipped",
      { provider: "solapi_alimtalk" },
    );
    return {
      ok: false,
      sent: 0,
      skipped: true,
      error:
        status.missing.length > 0
          ? `미설정 환경변수: ${status.missing.join(", ")}`
          : "알림톡 템플릿 ID가 설정되지 않았습니다.",
    };
  }

  const variables = {
    "#{구분}": clipText(input.categoryLabel, 40),
    "#{이름}": clipText(input.applicantName, 40),
    "#{연락처}": clipText(input.applicantPhone, 30),
    "#{내용}": clipText(input.summary, 300),
  };

  const messages = phones.map((to) => {
    const msg: Record<string, unknown> = {
      to,
      kakaoOptions: {
        pfId,
        templateId,
        disableSms: !from,
        variables,
      },
    };
    if (from) msg.from = from;
    return msg;
  });

  try {
    const authorization = await buildSolapiAuthHeader(apiKey, apiSecret);
    const res = await fetch(
      "https://api.solapi.com/messages/v4/send-many/detail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorization,
        },
        body: JSON.stringify({ messages }),
      },
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(
        data?.errorMessage ||
          data?.message ||
          `Solapi Alimtalk failed with ${res.status}`,
      );
    }

    const failedList: Array<{ to?: string; statusMessage?: string; statusCode?: string }> =
      Array.isArray(data?.failedMessageList) ? data.failedMessageList : [];
    const groupId: string | null = data?.groupInfo?.groupId ?? null;

    if (failedList.length > 0) {
      const reason = failedList
        .map(
          (item) =>
            `${item.statusCode ?? ""} ${item.statusMessage ?? "발송 실패"}`.trim(),
        )
        .join(" / ");
      await Promise.all(
        phones.map((to) =>
          logNotification(
            {
              eventType: input.eventType,
              channel: "sms",
              recipientType: "admin",
              recipientPhone: to,
              title: input.categoryLabel,
              content: input.content,
              data: { ...input.data, variables, failedList },
            },
            "failed",
            {
              provider: "solapi_alimtalk",
              providerMessageId: groupId,
              error: reason,
            },
          ),
        ),
      );
      return {
        ok: false,
        sent: Math.max(0, phones.length - failedList.length),
        error: reason,
      };
    }

    await Promise.all(
      phones.map((to) =>
        logNotification(
          {
            eventType: input.eventType,
            channel: "sms",
            recipientType: "admin",
            recipientPhone: to,
            title: input.categoryLabel,
            content: input.content,
            data: { ...input.data, variables },
          },
          "sent",
          {
            provider: "solapi_alimtalk",
            providerMessageId: groupId,
          },
        ),
      ),
    );
    return { ok: true, sent: phones.length };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await Promise.all(
      phones.map((to) =>
        logNotification(
          {
            eventType: input.eventType,
            channel: "sms",
            recipientType: "admin",
            recipientPhone: to,
            title: input.categoryLabel,
            content: input.content,
            data: { ...input.data, variables },
          },
          "failed",
          {
            provider: "solapi_alimtalk",
            error: message,
          },
        ),
      ),
    );
    return { ok: false, sent: 0, error: message };
  }
}

async function notifyAdminAlert(input: AdminAlimtalkSendInput) {
  const alimtalkEnabled = process.env.KAKAO_ALIMTALK_ENABLED === "true";
  if (alimtalkEnabled) {
    await sendAdminAlimtalk(input);
    return;
  }

  const adminPhones = parseAdminPhones();
  if (adminPhones.length === 0) return;

  await Promise.all(
    adminPhones.map((phone) =>
      sendNotification({
        eventType: input.eventType,
        channel: "sms",
        recipientType: "admin",
        recipientPhone: phone,
        title: input.categoryLabel,
        content: input.content,
        data: input.data,
      }),
    ),
  );
}

export async function sendAdminAlimtalkTest(): Promise<{
  ok: boolean;
  sent: number;
  error?: string;
}> {
  const now = new Date().toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  return sendAdminAlimtalk({
    kind: "test",
    eventType: "admin.alimtalk_test",
    categoryLabel: "테스트 알림",
    applicantName: "관리자 테스트",
    applicantPhone: "010-0000-0000",
    summary: `100투더퓨처 알림톡 연동 테스트 (${now})`,
    content: `[테스트 알림] 100투더퓨처 알림톡 연동 테스트 (${now})`,
    data: { testedAt: now },
  });
}

async function sendNotification(payload: NotificationPayload) {
  if (payload.channel === "webhook") {
    await sendWebhook(payload);
    return;
  }
  if (payload.channel === "sms") {
    await sendSolapiSms(payload);
    return;
  }
  await logNotification(payload, "skipped", { provider: "push" });
}

function bookingScheduleText(input: {
  preferred_date?: string | null;
  preferred_time?: string | null;
}) {
  return [input.preferred_date, input.preferred_time].filter(Boolean).join(" ");
}

function budgetText(input: {
  budget_min?: number | null;
  budget_max?: number | null;
}) {
  if (input.budget_min && input.budget_max) {
    return `${input.budget_min.toLocaleString("ko-KR")}~${input.budget_max.toLocaleString("ko-KR")}원`;
  }
  if (input.budget_min)
    return `${input.budget_min.toLocaleString("ko-KR")}원 이상`;
  if (input.budget_max)
    return `${input.budget_max.toLocaleString("ko-KR")}원 이하`;
  return "";
}

export async function notifyLessonRequestCreated(input: {
  id: string;
  customer_name: string;
  customer_phone: string;
  region: string;
  goals: string[];
  preferred_days?: string[];
  preferred_time_slot?: string | null;
  budget_min?: number | null;
  budget_max?: number | null;
}) {
  const requestUrl = `${SITE_URL}/admin`;
  const goals = input.goals.join(", ");
  const preferred = [
    ...(input.preferred_days ?? []),
    input.preferred_time_slot ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  const budget = budgetText(input);
  const summaryParts = [
    input.region,
    goals ? `목표: ${goals}` : "",
    preferred ? `선호: ${preferred}` : "",
    budget ? `예산: ${budget}` : "",
  ].filter(Boolean);
  const summary = summaryParts.join(" / ");
  const customerText = `[100 to the Future] 레슨 견적 요청이 접수되었습니다. 요청번호: ${input.id}. 조건에 맞는 프로를 확인해 안내드릴게요.`;
  const adminText = `[레슨 견적 요청] ${input.customer_name} ${input.customer_phone} / ${summary}`;

  await Promise.all([
    sendNotification({
      eventType: "lesson_request.created",
      channel: "sms",
      recipientType: "customer",
      recipientPhone: input.customer_phone,
      title: "견적 요청 접수",
      content: customerText,
      data: input,
    }),
    sendNotification({
      eventType: "lesson_request.created",
      channel: "webhook",
      recipientType: "admin",
      title: "새 레슨 견적 요청",
      content: `${adminText} / 관리자: ${requestUrl}`,
      data: input,
    }),
    notifyAdminAlert({
      kind: "lesson_request",
      eventType: "lesson_request.created",
      categoryLabel: "새 레슨 견적 요청",
      applicantName: input.customer_name,
      applicantPhone: input.customer_phone,
      summary,
      content: adminText,
      data: input,
    }),
  ]);
}

export async function notifyBookingCreated(input: {
  id: string;
  instructor_id: string;
  instructor_name?: string | null;
  student_name: string;
  student_phone: string;
  preferred_date?: string | null;
  preferred_time?: string | null;
  region?: string | null;
  goal?: string | null;
}) {
  const schedule = bookingScheduleText(input);
  const bookingUrl = `${SITE_URL}/bookings`;
  const summaryParts = [
    input.instructor_name || "",
    schedule,
    input.region || "",
    input.goal || "",
  ].filter(Boolean);
  const summary = summaryParts.join(" / ");
  const customerText = `[100 to the Future] 예약 요청이 접수되었습니다. 예약번호: ${input.id}${
    schedule ? ` / 희망: ${schedule}` : ""
  }. 조회/취소: ${bookingUrl}`;
  const adminText = `[예약 요청] ${input.student_name} ${input.student_phone}${
    summary ? ` / ${summary}` : ""
  }`;

  await Promise.all([
    sendNotification({
      eventType: "booking.created",
      channel: "sms",
      recipientType: "customer",
      recipientPhone: input.student_phone,
      title: "예약 요청 접수",
      content: customerText,
      data: input,
    }),
    sendNotification({
      eventType: "booking.created",
      channel: "webhook",
      recipientType: "admin",
      title: "새 예약 요청",
      content: `${adminText} / 관리자: ${SITE_URL}/admin`,
      data: input,
    }),
    notifyAdminAlert({
      kind: "booking",
      eventType: "booking.created",
      categoryLabel: "새 예약 요청",
      applicantName: input.student_name,
      applicantPhone: input.student_phone,
      summary: summary || "예약 문의 접수",
      content: adminText,
      data: input,
    }),
  ]);
}

export async function notifyInstructorApplicationCreated(input: {
  id: string;
  display_name: string;
  phone: string;
  region: string;
  career_years: number;
  specialties: string[];
}) {
  const summaryParts = [
    input.region,
    input.career_years ? `경력 ${input.career_years}년` : "",
    input.specialties.length > 0 ? input.specialties.join(", ") : "",
  ].filter(Boolean);
  const summary = summaryParts.join(" / ");
  const adminText = `[프로 입점 신청] ${input.display_name} ${input.phone} / ${summary}`;

  await Promise.all([
    sendNotification({
      eventType: "instructor_application.created",
      channel: "webhook",
      recipientType: "admin",
      title: "새 프로 입점 신청",
      content: `${adminText} / 관리자: ${SITE_URL}/admin`,
      data: input,
    }),
    notifyAdminAlert({
      kind: "instructor_application",
      eventType: "instructor_application.created",
      categoryLabel: "새 프로 입점 신청",
      applicantName: input.display_name,
      applicantPhone: input.phone,
      summary,
      content: adminText,
      data: input,
    }),
  ]);
}

export async function notifyBookingStatusChanged(input: {
  id: string;
  status: BookingStatus | string;
  student_name?: string | null;
  student_phone?: string | null;
  instructor_name?: string | null;
  preferred_date?: string | null;
  preferred_time?: string | null;
}) {
  const statusLabels: Record<string, string> = {
    requested: "요청됨",
    confirmed: "확정",
    completed: "완료",
    canceled: "취소",
    rejected: "거절",
    no_show: "노쇼",
  };
  const label = statusLabels[input.status] ?? input.status;
  const schedule = bookingScheduleText(input);
  const bookingUrl = `${SITE_URL}/bookings`;
  const customerText = `[100 to the Future] 예약 상태가 '${label}'(으)로 변경되었습니다.${
    schedule ? ` 일정: ${schedule}.` : ""
  } 예약번호: ${input.id} / 조회: ${bookingUrl}`;
  const adminText = `[예약 상태 변경] ${input.id} -> ${label}${
    input.student_name ? ` / ${input.student_name}` : ""
  }`;

  await Promise.all([
    input.student_phone
      ? sendNotification({
          eventType: "booking.status_changed",
          channel: "sms",
          recipientType: "customer",
          recipientPhone: input.student_phone,
          title: "예약 상태 변경",
          content: customerText,
          data: input,
        })
      : Promise.resolve(),
    sendNotification({
      eventType: "booking.status_changed",
      channel: "webhook",
      recipientType: "admin",
      title: "예약 상태 변경",
      content: adminText,
      data: input,
    }),
  ]);
}
