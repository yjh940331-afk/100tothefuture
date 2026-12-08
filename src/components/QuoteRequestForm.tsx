"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LESSON_PLACES, REGIONS, SPECIALTIES } from "@/lib/constants";
import { CONTACT_METHODS, contactMemo } from "@/lib/contact";
import { formatUtmMemo, trackAdEvent } from "@/lib/analytics";

const SKILL_LEVELS = [
  "처음 시작",
  "입문 1년 미만",
  "보기 플레이어",
  "90대",
  "80대 이하",
] as const;

const SCORE_RANGES = [
  "아직 모름",
  "120타 이상",
  "110~119타",
  "100~109타",
  "90~99타",
  "80대 이하",
] as const;

const DAYS = ["월", "화", "수", "목", "금", "토", "일"] as const;
const TIME_SLOTS = ["오전", "오후", "저녁", "상관없음"] as const;
const PACKAGE_OPTIONS = [
  "1회 체험",
  "4회 패키지",
  "8회 이상 집중반",
  "필드 동반 레슨",
  "상담 후 결정",
] as const;

const DIAGNOSIS_OPTIONS = [
  {
    key: "driver-ob",
    title: "OB · 슬라이스형",
    desc: "드라이버 티샷이 불안해요",
    goal: "드라이버",
  },
  {
    key: "iron-contact",
    title: "컨택 · 캐스팅형",
    desc: "아이언 뒤땅·탑핑이 잦아요",
    goal: "아이언",
  },
  {
    key: "short-game",
    title: "숏게임형",
    desc: "그린 주변 어프로치가 약해요",
    goal: "숏게임",
  },
  {
    key: "three-putt",
    title: "3퍼트형",
    desc: "퍼팅 거리감에서 타수를 잃어요",
    goal: "퍼팅",
  },
  {
    key: "first-field",
    title: "첫 필드 준비형",
    desc: "라운드를 앞두고 급히 점검해요",
    goal: "필드레슨",
  },
  {
    key: "break-100",
    title: "100타 탈출형",
    desc: "전반적으로 100타를 깨고 싶어요",
    goal: "100타 탈출",
  },
] as const;

type FormState = {
  customer_name: string;
  customer_phone: string;
  contact_method: string;
  contact_detail: string;
  diagnoses: string[];
  region: string;
  lesson_places: string[];
  goals: string[];
  skill_level: string;
  score_range: string;
  preferred_days: string[];
  preferred_time_slot: string;
  budget_min: string;
  budget_max: string;
  instructor_gender_preference: string;
  package_preference: string;
  memo: string;
};

const initialForm: FormState = {
  customer_name: "",
  customer_phone: "",
  contact_method: "kakao",
  contact_detail: "",
  diagnoses: [],
  region: REGIONS[0],
  lesson_places: [],
  goals: [],
  skill_level: "",
  score_range: "",
  preferred_days: [],
  preferred_time_slot: "",
  budget_min: "",
  budget_max: "",
  instructor_gender_preference: "",
  package_preference: "",
  memo: "",
};

function resolveInitialGoal(raw?: string): {
  goals: string[];
  diagnoses: string[];
} {
  if (!raw?.trim()) return { goals: [], diagnoses: [] };
  const normalized = raw.trim();
  const exact = SPECIALTIES.find((item) => item === normalized);
  const fuzzy =
    exact ??
    SPECIALTIES.find((item) => normalized.includes(item)) ??
    (normalized.includes("100타") || normalized.includes("초보")
      ? "100타 탈출"
      : normalized.includes("입문")
        ? "입문"
        : undefined);

  if (!fuzzy) return { goals: [], diagnoses: [] };
  const matchedDiag = DIAGNOSIS_OPTIONS.find((item) => item.goal === fuzzy);
  return {
    goals: [fuzzy],
    diagnoses: matchedDiag ? [matchedDiag.key] : [],
  };
}

export function QuoteRequestForm({
  initialGoal,
  member,
}: {
  initialGoal?: string;
  member?: {
    name?: string | null;
    phone?: string | null;
    region?: string | null;
  } | null;
} = {}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FormState>(() => {
    const resolved = resolveInitialGoal(initialGoal);
    return {
      ...initialForm,
      customer_name: member?.name ?? "",
      customer_phone: member?.phone ?? "",
      region:
        member?.region &&
        REGIONS.includes(member.region as (typeof REGIONS)[number])
          ? member.region
          : initialForm.region,
      goals: resolved.goals,
      diagnoses: resolved.diagnoses,
    };
  });
  const [privacy, setPrivacy] = useState(false);
  const [thirdParty, setThirdParty] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [requestId, setRequestId] = useState("");
  const [demo, setDemo] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const selectedSummary = useMemo(() => {
    const chunks = [
      form.goals.slice(0, 2).join(", "),
      form.score_range,
      form.region,
      form.preferred_time_slot,
    ].filter(Boolean);
    return chunks.join(" · ");
  }, [form]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggle(
    key: "lesson_places" | "goals" | "preferred_days",
    value: string,
  ) {
    setForm((current) => {
      const exists = current[key].includes(value);
      return {
        ...current,
        [key]: exists
          ? current[key].filter((item) => item !== value)
          : [...current[key], value],
      };
    });
  }

  function toggleDiagnosis(key: string) {
    const option = DIAGNOSIS_OPTIONS.find((item) => item.key === key);
    if (!option) return;

    setForm((current) => {
      const exists = current.diagnoses.includes(key);
      return {
        ...current,
        diagnoses: exists
          ? current.diagnoses.filter((item) => item !== key)
          : [...current.diagnoses, key],
        goals: current.goals.includes(option.goal)
          ? current.goals
          : [...current.goals, option.goal],
      };
    });
  }

  function goToStep(next: 1 | 2 | 3) {
    setError("");
    if (next > 1 && form.goals.length === 0) {
      setError("가장 가까운 고민 유형이나 목표를 1개 이상 선택해주세요.");
      return;
    }
    setStep(next);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (form.goals.length === 0) {
      setStep(1);
      setError("고민 유형이나 목표를 하나 이상 선택해주세요.");
      return;
    }
    if (!form.customer_name.trim() || !form.customer_phone.trim()) {
      setError("이름과 연락처를 입력해주세요.");
      return;
    }
    if (!privacy || !thirdParty) {
      setError("개인정보 수집·이용 및 매칭 프로 제공 동의가 필요합니다.");
      return;
    }

    setStatus("loading");
    try {
      const { diagnoses, contact_method, contact_detail, ...payload } = form;
      const diagnosisLabels = diagnoses
        .map((key) => DIAGNOSIS_OPTIONS.find((item) => item.key === key)?.title)
        .filter(Boolean);
      const memo = [
        diagnosisLabels.length
          ? `진단 유형: ${diagnosisLabels.join(", ")}`
          : "",
        contactMemo(contact_method, contact_detail),
        formatUtmMemo(),
        form.memo.trim(),
      ]
        .filter(Boolean)
        .join("\n")
        .slice(0, 790);

      const res = await fetch("/api/lesson-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          budget_min: form.budget_min ? Number(form.budget_min) : null,
          budget_max: form.budget_max ? Number(form.budget_max) : null,
          memo,
          privacy_agreed: privacy,
          marketing_agreed: marketing,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setStatus("error");
        setError(data.error || "진단 요청을 저장하지 못했습니다.");
        return;
      }
      trackAdEvent("lead_submitted", { channel: "quote_request" });
      setDemo(Boolean(data.demo));
      setRequestId(data.id ?? "");
      setStatus("done");
    } catch {
      setStatus("error");
      setError("네트워크 상태를 확인한 뒤 다시 시도해주세요.");
    }
  }

  if (status === "done") {
    return (
      <div className="motion-pop-in card p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-fairway-100 text-fairway-800">
          <svg
            viewBox="0 0 20 20"
            className="h-7 w-7"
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
        <h2 className="mt-4 text-2xl font-black text-fairway-950">
          100타 진단 요청이 접수됐어요
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-fairway-600">
          입력하신 고민과 조건을 확인해 가장 잘 맞는 프로와 레슨 방향을 빠르게
          안내드릴게요.
        </p>
        {requestId && (
          <div className="mx-auto mt-5 max-w-md rounded-2xl border border-sand-200 bg-cream p-4 text-left">
            <p className="text-xs font-bold text-fairway-500">요청번호</p>
            <p className="mt-1 break-all font-mono text-sm font-black text-fairway-950">
              {requestId}
            </p>
          </div>
        )}
        {demo && (
          <p className="mx-auto mt-3 max-w-md rounded-xl bg-gold-100 px-3 py-2 text-xs font-semibold text-gold-900">
            데모 모드입니다. Supabase 연결 후 실제 요청이 저장됩니다.
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link href="/pros/lee-hyun#direct-contact" className="btn-primary">
            이현 프로에게 바로 문의
          </Link>
          <Link href="/pros" className="btn-outline">
            검증 프로 둘러보기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card overflow-hidden">
      {/* 상단 3스텝 진행 바 */}
      <div className="border-b border-sand-200 bg-cream/70 px-5 py-4 sm:px-7">
        <div className="grid grid-cols-3 gap-2">
          {[
            { num: 1 as const, label: "01 고민 선택" },
            { num: 2 as const, label: "02 타수 · 조건" },
            { num: 3 as const, label: "03 연락처" },
          ].map((item) => {
            const active = step === item.num;
            const passed = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => goToStep(item.num)}
                className={`cursor-pointer rounded-xl px-2.5 py-2 text-center text-xs font-extrabold transition-colors sm:text-sm ${
                  active
                    ? "bg-fairway-950 text-white shadow-sm"
                    : passed
                      ? "bg-gold-100 text-gold-900 hover:bg-gold-200"
                      : "bg-white text-fairway-500 hover:bg-white/80"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {selectedSummary && (
          <p className="mt-3 truncate text-xs font-semibold text-fairway-600">
            선택 요약: <span className="text-fairway-950">{selectedSummary}</span>
          </p>
        )}
      </div>

      <div className="p-5 sm:p-7">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="motion-reveal space-y-6">
            <div>
              <p className="eyebrow-club">Step 01</p>
              <h2 className="mt-1 text-xl font-black text-fairway-950 sm:text-2xl">
                가장 답답한 골프 고민부터 골라주세요
              </h2>
              <p className="mt-1 text-sm text-fairway-600">
                복수 선택 가능하며, 고르면 레슨 목표가 자동으로 채워집니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {DIAGNOSIS_OPTIONS.map((option) => (
                <DiagnosisCard
                  key={option.key}
                  title={option.title}
                  desc={option.desc}
                  active={form.diagnoses.includes(option.key)}
                  onClick={() => toggleDiagnosis(option.key)}
                />
              ))}
            </div>

            <ChoiceGroup title="세부 목표 (필요 시 추가)">
              {SPECIALTIES.map((goal) => (
                <Choice
                  key={goal}
                  label={goal}
                  checked={form.goals.includes(goal)}
                  onChange={() => toggle("goals", goal)}
                />
              ))}
            </ChoiceGroup>

            {error && <ErrorBox message={error} />}

            <div className="flex justify-end border-t border-sand-200 pt-5">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="btn-primary w-full sm:w-auto sm:min-w-[190px]"
              >
                다음 · 타수 및 조건 입력 →
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="motion-reveal space-y-6">
            <div>
              <p className="eyebrow-club">Step 02</p>
              <h2 className="mt-1 text-xl font-black text-fairway-950 sm:text-2xl">
                현재 타수와 희망 지역을 알려주세요
              </h2>
              <p className="mt-1 text-sm text-fairway-600">
                잘 모르시는 항목은 비워두고 넘어가셔도 됩니다.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="레슨 희망 지역 *">
                <select
                  className="input"
                  value={form.region}
                  onChange={(event) => set("region", event.target.value)}
                >
                  {REGIONS.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="평균 스코어">
                <select
                  className="input"
                  value={form.score_range}
                  onChange={(event) => set("score_range", event.target.value)}
                >
                  <option value="">선택 안 함</option>
                  {SCORE_RANGES.map((score) => (
                    <option key={score} value={score}>
                      {score}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="현재 구력 · 실력">
                <select
                  className="input"
                  value={form.skill_level}
                  onChange={(event) => set("skill_level", event.target.value)}
                >
                  <option value="">선택 안 함</option>
                  {SKILL_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="선호 시간대">
                <select
                  className="input"
                  value={form.preferred_time_slot}
                  onChange={(event) =>
                    set("preferred_time_slot", event.target.value)
                  }
                >
                  <option value="">선택 안 함</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowMore((value) => !value)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-sand-200 bg-cream px-4 py-3 text-sm font-bold text-fairway-900 transition hover:border-fairway-300"
              >
                <span>장소 · 요일 · 예산 세부 조건 (선택)</span>
                <span className="text-xs font-semibold text-fairway-500">
                  {showMore ? "접기 ▲" : "펼치기 ▼"}
                </span>
              </button>

              {showMore && (
                <div className="motion-reveal mt-3 space-y-4 rounded-2xl border border-sand-200 bg-cream/60 p-4">
                  <ChoiceGroup title="희망 레슨 장소">
                    {LESSON_PLACES.map((place) => (
                      <Choice
                        key={place}
                        label={place}
                        checked={form.lesson_places.includes(place)}
                        onChange={() => toggle("lesson_places", place)}
                      />
                    ))}
                  </ChoiceGroup>

                  <ChoiceGroup title="가능 요일">
                    {DAYS.map((day) => (
                      <Choice
                        key={day}
                        label={day}
                        checked={form.preferred_days.includes(day)}
                        onChange={() => toggle("preferred_days", day)}
                      />
                    ))}
                  </ChoiceGroup>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="예산 상한 (회당)">
                      <input
                        className="input"
                        type="number"
                        min="0"
                        step="10000"
                        value={form.budget_max}
                        onChange={(event) =>
                          set("budget_max", event.target.value)
                        }
                        placeholder="예: 100000"
                      />
                    </Field>
                    <Field label="희망 레슨 구성">
                      <select
                        className="input"
                        value={form.package_preference}
                        onChange={(event) =>
                          set("package_preference", event.target.value)
                        }
                      >
                        <option value="">선택 안 함</option>
                        {PACKAGE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>
              )}
            </div>

            {error && <ErrorBox message={error} />}

            <div className="flex items-center justify-between gap-3 border-t border-sand-200 pt-5">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="btn-outline"
              >
                ← 이전
              </button>
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="btn-primary sm:min-w-[190px]"
              >
                다음 · 연락처 입력 →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="motion-reveal space-y-5">
            <div>
              <p className="eyebrow-club">Step 03</p>
              <h2 className="mt-1 text-xl font-black text-fairway-950 sm:text-2xl">
                마지막으로 안내받으실 연락처를 남겨주세요
              </h2>
              <p className="mt-1 text-sm text-fairway-600">
                선호하시는 연락 방식(카카오톡·문자 등)으로 편하게 안내드립니다.
              </p>
            </div>

            {member?.name && (
              <p className="rounded-xl bg-fairway-50 px-3.5 py-2.5 text-xs font-bold text-fairway-800">
                ✓ {member.name}님 회원정보로 자동 입력되었습니다.
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="성함 *">
                <input
                  className="input"
                  value={form.customer_name}
                  onChange={(event) => set("customer_name", event.target.value)}
                  placeholder="홍길동"
                  autoComplete="name"
                  required
                />
              </Field>
              <Field label="연락처 *">
                <input
                  className="input"
                  type="tel"
                  value={form.customer_phone}
                  onChange={(event) =>
                    set("customer_phone", event.target.value)
                  }
                  placeholder="010-0000-0000"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </Field>
              <Field label="선호 연락 방식">
                <select
                  className="input"
                  value={form.contact_method}
                  onChange={(event) =>
                    set("contact_method", event.target.value)
                  }
                >
                  {CONTACT_METHODS.map((method) => (
                    <option key={method.value} value={method.value}>
                      {method.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="카카오톡 ID / 오픈채팅 (선택)">
                <input
                  className="input"
                  value={form.contact_detail}
                  onChange={(event) =>
                    set("contact_detail", event.target.value)
                  }
                  placeholder="필요 시 입력"
                  maxLength={120}
                />
              </Field>
            </div>

            <Field label="추가로 전하고 싶은 고민 (선택)">
              <textarea
                className="input min-h-24"
                value={form.memo}
                onChange={(event) => set("memo", event.target.value)}
                maxLength={600}
                placeholder="예: 드라이버 슬라이스 때문에 OB가 잦아 100타를 못 깨고 있습니다."
              />
            </Field>

            <div className="space-y-2 rounded-2xl border border-sand-200 bg-cream p-4">
              <Agreement checked={privacy} onChange={setPrivacy} required>
                개인정보 수집 및 이용에 동의합니다.{" "}
                <Link href="/privacy" className="underline" target="_blank">
                  내용 보기
                </Link>
              </Agreement>
              <Agreement checked={thirdParty} onChange={setThirdParty} required>
                맞춤 레슨 제안 및 상담을 위해 연락처와 요청 내용을 매칭된 레슨
                프로에게 제공하는 것에 동의합니다.
              </Agreement>
              <Agreement checked={marketing} onChange={setMarketing}>
                레슨 추천 및 이벤트 안내를 받을게요.
              </Agreement>
            </div>

            {error && <ErrorBox message={error} />}

            <div className="flex items-center justify-between gap-3 border-t border-sand-200 pt-5">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="btn-outline"
              >
                ← 이전
              </button>
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary flex-1 sm:max-w-xs"
              >
                {status === "loading"
                  ? "진단 요청 저장 중..."
                  : "100타 맞춤 진단 완료"}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function ErrorBox({ message }: { message: string }) {
  return (
    <p
      className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-semibold text-rose-700"
      aria-live="polite"
    >
      {message}
    </p>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

function ChoiceGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="label">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function DiagnosisCard({
  title,
  desc,
  active,
  onClick,
}: {
  title: string;
  desc: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[84px] cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-200 ${
        active
          ? "border-fairway-900 bg-fairway-950 text-white shadow-sm"
          : "border-sand-200 bg-cream/60 text-fairway-950 hover:border-fairway-400 hover:bg-white"
      }`}
    >
      <span
        className={`block text-sm font-black ${
          active ? "text-gold-300" : "text-fairway-950"
        }`}
      >
        {title}
      </span>
      <span
        className={`mt-1 block text-xs leading-relaxed ${
          active ? "text-fairway-100" : "text-fairway-600"
        }`}
      >
        {desc}
      </span>
    </button>
  );
}

function Choice({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
        checked
          ? "border-fairway-900 bg-fairway-900 text-white"
          : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {label}
    </label>
  );
}

function Agreement({
  checked,
  onChange,
  required = false,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-sand-200 bg-white px-3.5 py-3 text-xs leading-relaxed text-fairway-700 sm:text-sm">
      <input
        type="checkbox"
        className="mt-0.5 h-4 w-4 rounded border-sand-300"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        required={required}
      />
      <span>
        <b>{required ? "[필수]" : "[선택]"}</b> {children}
      </span>
    </label>
  );
}
