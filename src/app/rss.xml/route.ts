import { listInstructors } from "@/lib/data";
import { GOLF_INFO_CATEGORIES } from "@/lib/golf-info";
import { DEFAULT_DESCRIPTION, absoluteUrl } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const pros = await listInstructors();
  const now = new Date().toUTCString();

  const items = [
    {
      title: "이현 프로 100타 탈출 1:1 골프 레슨 안내",
      link: absoluteUrl("/break100"),
      description:
        "JTBC GOLF 레슨 스튜디오·골짤강 출연 이현 프로와 함께하는 100타 탈출, 드라이버 OB·슬라이스, 비거리 교정 1:1 레슨. 카톡·인스타 DM 바로 문의.",
      pubDate: now,
    },
    {
      title: "이현 프로 JTBC GOLF 무료 영상 처방전 10편 (누적 200만+ 조회)",
      link: absoluteUrl("/lessons"),
      description:
        "62만 조회 임팩트 손목의 비밀, 61만 조회 그립 레슨, 20만 조회 헤드스피드, 드라이버 슬라이스·필드 실전까지 이현 프로 대표 레슨 영상 모음.",
      pubDate: now,
    },
    ...pros.map((pro) => ({
      title: `${pro.display_name} ${pro.region} 골프레슨 · ${pro.specialties.slice(0, 3).join(", ")}`,
      link: absoluteUrl(`/pros/${pro.slug}`),
      description: pro.bio,
      pubDate: now,
    })),
    ...GOLF_INFO_CATEGORIES.map((cat) => ({
      title: `[골프 가이드] ${cat.title} — ${cat.highlights.join(", ")}`,
      link: absoluteUrl(`/info/${cat.slug}`),
      description: cat.description,
      pubDate: now,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} 골프 · 100타 탈출 레슨 매칭`)}</title>
    <link>${escapeXml(absoluteUrl("/"))}</link>
    <description>${escapeXml(DEFAULT_DESCRIPTION)}</description>
    <language>ko</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${escapeXml(absoluteUrl("/rss.xml"))}" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${item.pubDate}</pubDate>
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
