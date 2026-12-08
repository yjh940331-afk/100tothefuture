"use client";

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  topic?: string;
};

const UTM_STORAGE_KEY = "ttf_utm_attribution";
const UTM_KEYS: (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "topic",
];

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    wcs?: {
      inflow?: () => void;
      trans?: (conv: { type: string; value?: string }) => void;
    };
    wcs_add?: Record<string, string>;
    wcs_do?: (opt?: Record<string, unknown>) => void;
  }
}

export function captureUtmFromUrl(): UtmParams | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const found: UtmParams = {};
    let hasAny = false;
    for (const key of UTM_KEYS) {
      const value = params.get(key)?.trim();
      if (value) {
        found[key] = value.slice(0, 80);
        hasAny = true;
      }
    }
    if (hasAny) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
      return found;
    }
    return getStoredUtm();
  } catch {
    return null;
  }
}

export function getStoredUtm(): UtmParams | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UtmParams;
  } catch {
    return null;
  }
}

export function formatUtmMemo(): string {
  const utm = getStoredUtm();
  if (!utm) return "";
  const parts = [
    utm.utm_source,
    utm.utm_medium,
    utm.utm_campaign,
    utm.utm_content,
    utm.topic ? `topic=${utm.topic}` : "",
  ].filter(Boolean);
  return parts.length > 0 ? `[유입경로: ${parts.join(" / ")}]` : "";
}

export function trackAdEvent(
  eventName:
    | "contact_kakao"
    | "contact_instagram_dm"
    | "copy_inquiry_message"
    | "lead_submitted"
    | "video_play",
  meta: Record<string, string | number | undefined> = {},
) {
  if (typeof window === "undefined") return;

  try {
    const utm = getStoredUtm() ?? {};
    const payload = { ...utm, ...meta };

    // 1. GA4
    if (typeof window.gtag === "function") {
      if (eventName === "lead_submitted") {
        window.gtag("event", "generate_lead", payload);
      } else {
        window.gtag("event", eventName, payload);
      }
    }

    // 2. Meta (Instagram / Facebook) Pixel
    if (typeof window.fbq === "function") {
      if (
        eventName === "contact_kakao" ||
        eventName === "contact_instagram_dm"
      ) {
        window.fbq("track", "Contact", {
          content_name: meta.pro ?? "lee-hyun",
          content_category: eventName,
        });
      } else if (eventName === "lead_submitted") {
        window.fbq("track", "Lead", {
          content_name: meta.pro ?? "lee-hyun",
          content_category: meta.channel ?? "form",
        });
      } else if (eventName === "video_play") {
        window.fbq("track", "ViewContent", {
          content_name: meta.title ?? "lesson-video",
          content_type: "video",
        });
      }
    }

    // 3. Naver Search Ads / GFA Conversion (wcslog)
    if (
      window.wcs &&
      typeof window.wcs.trans === "function" &&
      (eventName === "lead_submitted" ||
        eventName === "contact_kakao" ||
        eventName === "contact_instagram_dm")
    ) {
      window.wcs.trans({ type: "lead", value: "1" });
    }
  } catch {
    /* ignore third-party script errors */
  }
}
