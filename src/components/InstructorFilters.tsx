"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import {
  REGIONS,
  SPECIALTIES,
  LESSON_PLACES,
  TIME_SLOTS,
} from "@/lib/constants";

const SORTS = [
  { key: "recommended", label: "추천순" },
  { key: "rating", label: "평점 높은순" },
  { key: "reviews", label: "후기 많은순" },
  { key: "price", label: "가격 낮은순" },
] as const;

const PRICE_MAX = [
  { key: "", label: "전체 가격" },
  { key: "60000", label: "6만원 이하" },
  { key: "80000", label: "8만원 이하" },
  { key: "120000", label: "12만원 이하" },
];

export function InstructorFilters() {
  const router = useRouter();
  const params = useSearchParams();
  const [expanded, setExpanded] = useState(false);

  const setParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      router.push(`/pros?${next.toString()}`, { scroll: false });
    },
    [params, router],
  );

  const toggleChip = useCallback(
    (key: string, value: string) => {
      const current = params.get(key);
      setParam(key, current === value ? "" : value);
    },
    [params, setParam],
  );

  const has = (key: string, value: string) => params.get(key) === value;
  const activeSpecialty = params.get("specialty") ?? "";
  const extraCount = ["place", "timeSlot", "priceMax"].filter((k) =>
    params.get(k),
  ).length;
  const hasAny = params.toString().length > 0;

  return (
    <div className="card p-4 sm:p-5">
      {/* 1행: 전문 분야 가로 칩 바 */}
      <div className="scrollbar-none flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setParam("specialty", "")}
          className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
            !activeSpecialty
              ? "border-fairway-950 bg-fairway-950 text-white"
              : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
          }`}
        >
          전체 분야
        </button>
        {SPECIALTIES.map((s) => {
          const active = activeSpecialty === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => toggleChip("specialty", s)}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                active
                  ? "border-fairway-950 bg-fairway-950 text-white"
                  : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      {/* 2행: 지역 · 정렬 · 세부 필터 토글 */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2.5 border-t border-sand-200 pt-3.5">
        <select
          aria-label="지역 선택"
          className="input !min-h-10 !w-auto min-w-[120px] !py-1.5 text-xs font-semibold sm:text-sm"
          value={params.get("region") ?? ""}
          onChange={(e) => setParam("region", e.target.value)}
        >
          <option value="">전체 지역</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <select
          aria-label="정렬 선택"
          className="input !min-h-10 !w-auto min-w-[120px] !py-1.5 text-xs font-semibold sm:text-sm"
          value={params.get("sort") ?? "recommended"}
          onChange={(e) => setParam("sort", e.target.value)}
        >
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={`btn-outline !min-h-10 !px-3.5 text-xs ${
            expanded || extraCount > 0 ? "border-fairway-700 bg-cream" : ""
          }`}
        >
          상세 필터{extraCount > 0 ? ` (${extraCount})` : ""}
        </button>

        {hasAny && (
          <button
            type="button"
            onClick={() => router.push("/pros", { scroll: false })}
            className="ml-auto cursor-pointer text-xs font-bold text-fairway-500 underline-offset-2 hover:text-fairway-950 hover:underline"
          >
            필터 초기화
          </button>
        )}
      </div>

      {expanded && (
        <div className="motion-reveal mt-4 grid gap-4 border-t border-sand-200 pt-4 sm:grid-cols-3">
          <div>
            <div className="label">레슨 장소</div>
            <div className="flex flex-wrap gap-1.5">
              {LESSON_PLACES.map((p) => (
                <Chip
                  key={p}
                  active={has("place", p)}
                  onClick={() => toggleChip("place", p)}
                >
                  {p}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <div className="label">가능 시간</div>
            <div className="flex flex-wrap gap-1.5">
              {TIME_SLOTS.map((t) => (
                <Chip
                  key={t.key}
                  active={has("timeSlot", t.key)}
                  onClick={() => toggleChip("timeSlot", t.key)}
                >
                  {t.label}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <div className="label">가격대</div>
            <select
              className="input !min-h-10 !py-1.5 text-xs font-semibold sm:text-sm"
              value={params.get("priceMax") ?? ""}
              onChange={(e) => setParam("priceMax", e.target.value)}
            >
              {PRICE_MAX.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-8 cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
        active
          ? "border-fairway-900 bg-fairway-900 text-white"
          : "border-sand-300 bg-white text-fairway-700 hover:border-fairway-400 hover:bg-cream"
      }`}
    >
      {children}
    </button>
  );
}
