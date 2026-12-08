import type { Metadata } from "next";
import { SITE_NAME, SITE_NAME_ALTERNATE, SITE_NAME_EN, SITE_URL } from "./site";

export const DEFAULT_TITLE = `${SITE_NAME} 골프 | 이현 프로·100타 탈출 골프 레슨 매칭`;
export const DEFAULT_DESCRIPTION =
  "100타 탈출을 준비하는 골퍼를 위한 검증 골프 레슨 매칭 플랫폼 100투더퓨처. JTBC GOLF 출연 이현 프로의 1:1 백타탈출·드라이버·비거리 레슨부터 맞춤 프로 비교까지 카카오톡·DM으로 편하게 문의하세요.";
export const KAKAO_OG_IMAGE = "/og-golf-start-kakao.jpg";
export const DEFAULT_OG_IMAGE = KAKAO_OG_IMAGE;

export const SEO_KEYWORDS = [
  "100투더퓨처 골프",
  "이현 프로 골프레슨",
  "JTBC 이현 프로",
  "100타 탈출",
  "백타 탈출 레슨",
  "골프레슨",
  "골프 개인레슨",
  "드라이버 슬라이스 레슨",
  "비거리 레슨",
  "골프 초보 레슨",
  "수도권 골프레슨",
];

export function absoluteUrl(pathOrUrl = "/") {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return new URL(pathOrUrl, SITE_URL).toString();
}

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

export function truncateMeta(value: string, max = 155) {
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function pageSeo({
  title,
  description,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  keywords = [],
  type = "website",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
}): Metadata {
  const cleanDescription = truncateMeta(description);
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description: cleanDescription,
    keywords: unique([...SEO_KEYWORDS, ...keywords]),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      locale: "ko_KR",
      url,
      siteName: SITE_NAME,
      title,
      description: cleanDescription,
      images: [
        {
          url: imageUrl,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: imageAlt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cleanDescription,
      images: [imageUrl],
    },
    robots: {
      index: !noIndex,
      follow: true,
      googleBot: {
        index: !noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: [SITE_NAME_EN, SITE_NAME_ALTERNATE],
    url: absoluteUrl(),
    logo: absoluteUrl("/icon.svg"),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: [SITE_NAME_EN, SITE_NAME_ALTERNATE],
    url: absoluteUrl(),
    inLanguage: "ko-KR",
    description: DEFAULT_DESCRIPTION,
  };
}
