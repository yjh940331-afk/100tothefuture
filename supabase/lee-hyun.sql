-- ================================================================
-- 100 to the Future — 대표 검증 프로: 이현 프로
-- Supabase SQL Editor에서 실행하면 instructors / lesson_packages에 upsert 됩니다.
-- ================================================================

insert into instructors
  (slug, display_name, profile_image, gallery, intro_video_url, bio, about, region, lesson_places,
   specialties, career_years, career_history, lesson_style, gender, price_from,
   response_time, badges, is_featured, is_active, verification_status, curriculum)
values
(
  'lee-hyun',
  '이현 프로',
  '/pros/lee-hyun-avatar.jpg',
  array[
    '/ads/golf-wear-brand-premium.jpg',
    '/ads/golf-field-package-premium.jpg',
    '/ads/golf-gear-fitting-premium.jpg'
  ],
  'https://www.youtube.com/watch?v=qGJiE8NL1To',
  'JTBC GOLF 레슨 스튜디오·골짤강 출연 · 100타 탈출 프라이빗 1:1 레슨',
  E'안녕하세요, 이현 프로입니다.\n\nJTBC GOLF 레슨 스튜디오, 라이브레슨 70, 골짤강에서 수많은 아마추어 골퍼분들과 함께하며 가장 많이 들었던 고민은 ''유튜브를 봐도 막상 내 몸에는 안 맞는다''는 이야기였습니다.\n\n억지로 어려운 자세를 만들기보다 현재 스윙에서 정말 필요한 한두 가지만 정확히 짚어드리는 편하고 자연스러운 1:1 레슨을 지향합니다. 드라이버 OB, 캐스팅, 체중이동, 비거리 고민으로 100타의 벽에 막혀 계시다면 부담 없이 편하게 연락 주세요.',
  '수도권 · 협의 가능',
  array['실내연습장','야외연습장','필드레슨'],
  array['100타 탈출','드라이버','비거리','아이언'],
  0,
  array[
    '프로골퍼 이현 (100투더퓨처 대표 검증 프로)',
    'JTBC GOLF 레슨 스튜디오 출연',
    'JTBC GOLF 라이브레슨 70 · 골짤강 레슨 출연',
    '아마추어 100타 탈출 · 비거리 1:1 프라이빗 레슨 운영',
    '공식 Instagram @leehyun_golf 운영'
  ],
  array['쉬운 언어 설명','자연스러운 스윙','캐스팅·체중이동 교정','편안한 1:1 분위기'],
  'male',
  0,
  '카톡·DM 당일 답변',
  array['founding_pro','media_featured','breakout_expert','profile_verified'],
  true,
  true,
  'verified'::verification_status,
  '[
    {"session":1,"title":"현재 스윙 진단 & 100타 막는 핵심 원인 1가지 찾기"},
    {"session":2,"title":"드라이버 순서·리듬 교정으로 OB·슬라이스 줄이기"},
    {"session":3,"title":"캐스팅·체중이동 교정으로 아이언 정타 & 비거리 확보"},
    {"session":4,"title":"상체 움직임 안정화 및 필드 실전 루틴 완성"}
  ]'::jsonb
)
on conflict (slug) do update set
  display_name = excluded.display_name,
  profile_image = excluded.profile_image,
  gallery = excluded.gallery,
  intro_video_url = excluded.intro_video_url,
  bio = excluded.bio,
  about = excluded.about,
  region = excluded.region,
  lesson_places = excluded.lesson_places,
  specialties = excluded.specialties,
  career_years = excluded.career_years,
  career_history = excluded.career_history,
  lesson_style = excluded.lesson_style,
  gender = excluded.gender,
  price_from = excluded.price_from,
  response_time = excluded.response_time,
  badges = excluded.badges,
  is_featured = excluded.is_featured,
  is_active = excluded.is_active,
  verification_status = excluded.verification_status,
  curriculum = excluded.curriculum;

delete from lesson_packages
where instructor_id = (select id from instructors where slug = 'lee-hyun')
  and title in (
    '프라이빗 1:1 개인레슨',
    '1회 스윙 진단 & 원포인트 레슨',
    '4회 백타탈출 집중 레슨',
    '필드 동반 실전 코칭'
  );

insert into lesson_packages
  (instructor_id, title, description, duration_minutes, session_count, price, sort_order)
select id, title, description, duration_minutes, session_count, price, sort_order
from instructors,
(values
  ('1회 스윙 진단 & 원포인트 레슨', '현재 스윙 핵심 원인 파악 및 맞춤 연습 드릴 처방', 50, 1, 0, 1),
  ('4회 백타탈출 집중 레슨', '드라이버 OB 줄이기 + 아이언 컨택·체중이동 집중 교정', 50, 4, 0, 2),
  ('필드 동반 실전 코칭', '연습장 스윙을 실제 코스 스코어로 연결하는 라운드 레슨', 180, 1, 0, 3)
) as pkgs(title, description, duration_minutes, session_count, price, sort_order)
where instructors.slug = 'lee-hyun';
