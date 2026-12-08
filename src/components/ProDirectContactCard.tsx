"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  QUICK_SCORE_OPTIONS,
  QUICK_STRUGGLE_OPTIONS,
  buildBreak100Message,
  type ProDirectContact,
} from "@/lib/pro-contacts";
import { formatUtmMemo, trackAdEvent } from "@/lib/analytics";
import { openExternal } from "@/lib/open-external";

type ProDirectContactCardProps = {
  proId: string;
  contact: ProDirectContact;
  variant?: "spotlight" | "sidebar";
  defaultScore?: string;
  defaultStruggle?: string;
  syncedStruggle?: string;
  watchedVideoTitle?: string;
  showProfileLink?: boolean;
};

export function ProDirectContactCard({
  proId,
  contact,
  variant = "spotlight",
  defaultScore = QUICK_SCORE_OPTIONS[2],
  defaultStruggle = QUICK_STRUGGLE_OPTIONS[0],
  syncedStruggle,
  watchedVideoTitle,
  showProfileLink = false,
}: ProDirectContactCardProps) {
  const [score, setScore] = useState<string>(defaultScore);
  const [manualOverride, setManualOverride] = useState<{
    forSynced: string | undefined;
    value: string;
  } | null>(null);
  const struggle =
    manualOverride && manualOverride.forSynced === syncedStruggle
      ? manualOverride.value
      : (syncedStruggle ?? defaultStruggle);
  const setStruggle = (next: string) =>
    setManualOverride({ forSynced: syncedStruggle, value: next });
  const [feedback, setFeedback] = useState<string>("");
  const [kakaoModalOpen, setKakaoModalOpen] = useState(false);

  const [quickName, setQuickName] = useState("");
  const [quickPhone, setQuickPhone] = useState("");
  const [quickPrivacy, setQuickPrivacy] = useState(true);
  const [quickStatus, setQuickStatus] = useState<
    "idle" | "loading" | "done" | "error"
  >("idle");
  const [quickError, setQuickError] = useState("");

  const message = useMemo(
    () =>
      buildBreak100Message({
        proName: contact.displayName,
        score,
        struggle,
        videoTitle: watchedVideoTitle,
      }),
    [contact.displayName, score, struggle, watchedVideoTitle],
  );

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      return true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        return document.execCommand("copy");
      } catch {
        return false;
      } finally {
        textarea.remove();
      }
    }
  }

  async function handleInstagramDm() {
    const copied = await copyMessage();
    trackAdEvent("contact_instagram_dm", {
      pro: contact.slug,
      score,
      struggle,
    });
    setFeedback(
      copied
        ? "문의 문구가 복사됐어요. 열리는 인스타 DM 창에 바로 붙여넣기 하세요!"
        : "인스타 DM 창으로 이동합니다. 편하게 백타 탈출 고민을 남겨보세요!",
    );
    const targetUrl = contact.instagramDmUrl || contact.instagramUrl;
    if (targetUrl) {
      openExternal(targetUrl);
    }
  }

  async function handleKakaoClick() {
    trackAdEvent("contact_kakao", {
      pro: contact.slug,
      score,
      struggle,
      mode: contact.kakaoUrl ? "direct_link" : "quick_modal",
    });
    if (contact.kakaoUrl) {
      const copied = await copyMessage();
      setFeedback(
        copied
          ? "문의 문구가 복사됐어요. 열리는 카카오톡 채팅방에 바로 붙여넣기 하세요!"
          : "카카오톡 상담창으로 이동합니다.",
      );
      openExternal(contact.kakaoUrl);
      return;
    }

    setQuickStatus("idle");
    setQuickError("");
    setKakaoModalOpen(true);
  }

  async function handleCopyOnly() {
    const copied = await copyMessage();
    trackAdEvent("copy_inquiry_message", { pro: contact.slug, score, struggle });
    setFeedback(
      copied
        ? "백타 탈출 문의 문구를 복사했어요."
        : "복사가 차단되었어요. 아래 문구를 길게 눌러 복사해주세요.",
    );
  }

  async function submitKakaoQuickRequest(event: React.FormEvent) {
    event.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) {
      setQuickError("이름과 연락처(또는 카톡 확인용 번호)를 입력해주세요.");
      return;
    }
    if (!quickPrivacy) {
      setQuickError("개인정보 수집·이용에 동의해주세요.");
      return;
    }

    setQuickStatus("loading");
    setQuickError("");
    try {
      const utmTag = formatUtmMemo();
      const goalText = ["연락 희망: 카카오톡", utmTag, message]
        .filter(Boolean)
        .join("\n")
        .slice(0, 490);
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instructor_id: proId,
          student_name: quickName.trim(),
          student_phone: quickPhone.trim(),
          goal: goalText,
          privacy_agreed: true,
          third_party_agreed: true,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setQuickStatus("error");
        setQuickError(data.error || "요청 접수 중 오류가 발생했습니다.");
        return;
      }
      trackAdEvent("lead_submitted", {
        pro: contact.slug,
        channel: "kakao_modal",
        score,
        struggle,
      });
      setQuickStatus("done");
    } catch {
      setQuickStatus("error");
      setQuickError("네트워크 상태를 확인한 뒤 다시 시도해주세요.");
    }
  }

  const isSidebar = variant === "sidebar";

  return (
    <>
      <div
        className={`rounded-2xl border border-sand-200 bg-white shadow-card ${
          isSidebar ? "p-5" : "p-5 sm:p-6"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-900">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-600" aria-hidden />
            10초 백타탈출 문의
          </span>
          <span className="text-xs font-semibold text-fairway-500">
            {contact.responseNote}
          </span>
        </div>

        <h3
          className={`mt-3 font-black tracking-tight text-fairway-950 ${
            isSidebar ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          {contact.headline}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-fairway-600">
          {contact.subline}
        </p>

        {/* Step 1: 현재 실력 */}
        <div className="mt-5">
          <p className="text-xs font-bold text-fairway-500">
            1. 현재 실력을 고르면 문의 문구가 자동으로 완성돼요
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK_SCORE_OPTIONS.map((option) => {
              const active = score === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setScore(option)}
                  aria-pressed={active}
                  className={`min-h-9 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "border-fairway-900 bg-fairway-900 text-white"
                      : "border-fairway-200 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-fairway-50"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: 가장 큰 고민 */}
        <div className="mt-4">
          <p className="text-xs font-bold text-fairway-500">2. 가장 답답한 고민</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK_STRUGGLE_OPTIONS.map((option) => {
              const active = struggle === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStruggle(option)}
                  aria-pressed={active}
                  className={`min-h-9 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "border-gold-500 bg-gold-100 text-gold-900"
                      : "border-fairway-200 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-fairway-50"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* 자동 생성 메시지 미리보기 */}
        <div className="mt-4 rounded-xl border border-sand-200 bg-cream p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-fairway-500">
              자동 완성된 문의 문구 (버튼 누르면 자동 복사)
            </span>
            <button
              type="button"
              onClick={handleCopyOnly}
              className="cursor-pointer text-xs font-bold text-fairway-700 underline-offset-2 hover:text-fairway-950 hover:underline"
            >
              복사
            </button>
          </div>
          <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-fairway-800">
            {message}
          </p>
        </div>

        {/* 메인 연락 CTA */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleKakaoClick}
            className="btn-kakao w-full"
          >
            <KakaoIcon />
            {contact.kakaoUrl ? "카카오톡 바로 문의" : "카카오톡으로 연락받기"}
          </button>

          {contact.instagramHandle && (
            <button
              type="button"
              onClick={handleInstagramDm}
              className="btn-primary w-full"
            >
              <InstagramIcon />
              인스타 DM 바로 보내기
            </button>
          )}
        </div>

        {feedback && (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 rounded-xl bg-fairway-50 px-3.5 py-2.5 text-xs font-bold leading-relaxed text-fairway-800"
          >
            {feedback}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-fairway-100 pt-3.5 text-xs text-fairway-500">
          {showProfileLink ? (
            <Link
              href={`/pros/${contact.slug}`}
              className="font-bold text-fairway-800 hover:underline"
            >
              {contact.displayName} 커리큘럼 · 경력 자세히 보기 →
            </Link>
          ) : (
            <span>회원가입 없이 바로 문의 가능</span>
          )}
          <Link
            href={`/pros/${contact.slug}/booking`}
            className="font-semibold text-fairway-600 underline-offset-2 hover:text-fairway-900 hover:underline"
          >
            일정 신청서로 남기기
          </Link>
        </div>
      </div>

      {/* 카카오톡 오픈채팅 URL 미설정 시 즉시 작동하는 10초 카톡 상담 요청 모달 */}
      {kakaoModalOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${contact.displayName} 카카오톡 상담 신청`}
        >
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setKakaoModalOpen(false)}
            className="motion-backdrop-in absolute inset-0 bg-fairway-950/55 backdrop-blur-sm"
          />
          <div className="motion-pop-in relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-fairway-100 bg-fairway-950 px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold text-gold-300">
                  카카오톡 빠른 상담
                </p>
                <h4 className="mt-0.5 text-base font-black">
                  {contact.displayName}에게 백타탈출 연락 남기기
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setKakaoModalOpen(false)}
                aria-label="닫기"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-fairway-200 hover:bg-white/10 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {quickStatus === "done" ? (
              <div className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-fairway-100 text-fairway-700">
                  <svg
                    viewBox="0 0 20 20"
                    className="h-6 w-6"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.4 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h5 className="mt-4 text-lg font-black text-fairway-950">
                  카카오톡 상담 요청이 접수됐어요!
                </h5>
                <p className="mt-2 text-sm leading-relaxed text-fairway-600">
                  남겨주신 연락처로 {contact.displayName} 측에서 확인 후
                  카카오톡·문자로 빠르게 안내드리겠습니다.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  {contact.instagramHandle && (
                    <button
                      type="button"
                      onClick={handleInstagramDm}
                      className="btn-primary w-full"
                    >
                      <InstagramIcon />
                      지금 바로 인스타 DM도 보내두기
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setKakaoModalOpen(false)}
                    className="btn-outline w-full"
                  >
                    닫기
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={submitKakaoQuickRequest}
                className="space-y-4 p-5"
              >
                <div className="rounded-xl bg-cream p-3 text-xs leading-relaxed text-fairway-700">
                  <span className="font-bold text-fairway-900">전달 내용:</span>{" "}
                  {score} · {struggle}
                </div>
                <div>
                  <label className="label">성함 *</label>
                  <input
                    className="input"
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="홍길동"
                    autoComplete="name"
                    required
                  />
                </div>
                <div>
                  <label className="label">카카오톡 연락받으실 번호 *</label>
                  <input
                    type="tel"
                    inputMode="tel"
                    className="input"
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    autoComplete="tel"
                    required
                  />
                </div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-fairway-600">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-fairway-300"
                    checked={quickPrivacy}
                    onChange={(e) => setQuickPrivacy(e.target.checked)}
                  />
                  <span>
                    레슨 상담을 위해 개인정보 수집 및 {contact.displayName} 측
                    제공에 동의합니다. (
                    <Link
                      href="/privacy"
                      target="_blank"
                      className="underline"
                    >
                      방침 보기
                    </Link>
                    )
                  </span>
                </label>

                {quickError && (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">
                    {quickError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={quickStatus === "loading"}
                  className="btn-kakao w-full"
                >
                  <KakaoIcon />
                  {quickStatus === "loading"
                    ? "접수 중..."
                    : "카카오톡 상담 신청 완료"}
                </button>

                {contact.instagramHandle && (
                  <button
                    type="button"
                    onClick={handleInstagramDm}
                    className="w-full py-1.5 text-center text-xs font-bold text-fairway-600 hover:text-fairway-900 hover:underline"
                  >
                    또는 인스타그램 @{contact.instagramHandle} DM으로 바로 보내기
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function KakaoIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 3C6.9 3 3 6.3 3 10.3c0 2.5 1.7 4.7 4.2 6L6.3 20c-.1.3.3.6.5.4l3.9-2.6c.4 0 .9.1 1.3.1 5.1 0 9-3.3 9-7.6S17.1 3 12 3z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
