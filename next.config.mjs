/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Cloudflare Pages 는 Next 기본 이미지 최적화를 지원하지 않아 unoptimized 사용.
    // (원하면 Cloudflare Images 로더로 교체 가능)
    unoptimized: true,
    remotePatterns: [
      // Supabase Storage 공개 버킷 (프로필/자격증 이미지)
      { protocol: "https", hostname: "*.supabase.co" },
      // YouTube 레슨 영상 썸네일
      { protocol: "https", hostname: "i.ytimg.com" },
      // 시드 데이터 및 에디토리얼 이미지
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
