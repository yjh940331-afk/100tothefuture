# 100 to the Future 운영 메모

서비스 방향은 **검증 프로 골프 레슨 예약 플랫폼**입니다.

## 관련 문서

- `docs/scaling.md`: MAU 10만까지 커질 때의 기술 판단, 유지할 것과 나중에 바꿀 것.
- `docs/supabase-company-checklist.md`: 회사에서 Supabase SQL Editor로 실행할 작업 순서.

## 이번에 추가된 기능

- `/bookings`: 사용자가 예약번호와 연락처로 본인 예약을 조회하고 취소하는 화면.
- `/request`: 고객이 프로를 고르지 않고 지역, 목표, 시간, 예산을 남기는 골프 레슨 견적 요청 화면.
- `/admin`: 프로 등록/수정 UI, 예약 상태 필터, 예약 상세 메모, 후기 답변 저장.
- `/admin` 견적 요청 탭: 신규 요청, 연락 완료, 견적 제안, 종료, 취소 상태로 브로커 운영 큐 관리.
- `/api/admin/instructors`: 관리자 전용 프로 생성/수정 API.
- `/api/lesson-requests`: 웹/앱에서 공용으로 쓸 수 있는 견적 요청 생성 API.
- 예약 생성/상태 변경 알림: webhook, SMS, 추후 앱 push로 확장 가능한 이벤트 구조.
- 사이트 URL 환경변수: `NEXT_PUBLIC_SITE_URL`로 sitemap, robots, metadata 기준 URL을 교체.

## 골프 전용 숨고형 브로커 모델

핵심 방향은 중계/뉴스가 아니라 **골프 레슨 교육사업 중간 브로커**입니다.

고객 흐름:

1. `/request`에서 지역, 목표, 레슨 장소, 요일/시간, 예산을 입력합니다.
2. 운영자가 `/admin`의 견적 요청 탭에서 조건을 확인합니다.
3. 조건이 맞는 프로 후보를 추리고 고객에게 비교 가능한 제안을 안내합니다.
4. 고객은 상담 후 직접 예약 또는 패키지 결제로 전환합니다.

프로 흐름:

1. 운영자가 프로필, 경력, 자격, 후기, 응답 속도를 검증합니다.
2. 조건이 맞는 고객 요청을 프로에게 연결합니다.
3. 다음 단계에서는 `lesson_quotes`를 사용해 프로가 직접 견적을 보내고, 앱 푸시/예약금 결제까지 연결합니다.

기존 운영 DB에는 아래 파일을 Supabase SQL Editor에서 먼저 실행해야 `/request` 저장이 가능합니다.

```sql
-- supabase/marketplace.sql
```

## 운영 환경변수

```env
NEXT_PUBLIC_SITE_URL=https://100tothefuture.com
NEXT_PUBLIC_NAVER_SITE_VERIFICATION=
ADMIN_NOTIFICATION_WEBHOOK_URL=
ADMIN_NOTIFICATION_PHONE=
SMS_NOTIFICATIONS_ENABLED=false
SOLAPI_API_KEY=
SOLAPI_API_SECRET=
SOLAPI_SENDER=
```

`NEXT_PUBLIC_SITE_URL`은 OpenNext 빌드에 사용하는 환경에서 대표 도메인으로 설정합니다.

## 도메인 연결 순서

1. Cloudflare Workers의 `100tothefuture` Worker에서 Custom domain을 추가합니다.
2. 운영 대표 주소는 `https://100tothefuture.com`입니다. `www`는 대표 주소로 영구 리다이렉트합니다.
3. Cloudflare DNS 또는 등록기관 DNS에서 해당 도메인이 Cloudflare로 향하게 설정합니다.
4. 빌드 환경의 `NEXT_PUBLIC_SITE_URL`을 대표 주소로 설정합니다.
5. `npm run cf:deploy`로 다시 배포합니다.

## 네이버 검색 노출

1. [네이버 서치어드바이저](https://searchadvisor.naver.com/) 웹마스터 도구에 `https://100tothefuture.com`을 등록합니다.
2. HTML 태그 소유확인을 사용할 경우 발급된 태그의 `content` 값만 빌드 환경의 `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`에 설정합니다. 배포 후 홈 HTML의 `<head>`에서 태그가 확인되면 소유확인을 진행합니다.
3. 사이트맵 제출에서 `https://100tothefuture.com/sitemap.xml`을 제출하고, 웹 페이지 수집에서 홈 URL을 요청합니다.
4. 수집·색인 리포트와 `site:100tothefuture.com`을 확인합니다. 색인 후에는 `100투더퓨처`, `백투더 퓨처 골프`, `백투더 퓨처`에서 각각 노출을 확인합니다.

## 재오픈 전 확인

- 관리자에서 `supabase/seed.sql`의 예시 프로(`kim-pro`, `park-pro`, `lee-pro`, `jung-pro`)를 확인하고 비공개 처리합니다. 같은 프로의 예시 후기도 숨김 처리한 뒤 `/pros`, 개별 프로 주소, `/sitemap.xml`을 확인합니다.
- 실제 사업자 정보와 운영 방식으로 이용약관 및 개인정보처리방침을 확정합니다. 현재 견적 요청 폼에는 별도의 제3자 제공 동의가 없지만 배정된 프로 화면에는 신청자 이름과 연락처가 표시됩니다. 동의 절차와 프로 화면의 개인정보 공개 범위를 맞춥니다.
- 추천 단계에서도 견적 요청의 예산과 희망 요일·시간을 확인합니다. 현재 자동 매칭 점수는 지역·목표·장소를 사용하고, 창립 프로 우선 순위가 점수보다 먼저 적용됩니다.
- 운영자 테스트 연락처를 사용해 견적 접수, 운영자 수신, 프로 제안, 고객 안내, 예약 확정 및 취소를 검증합니다. 문자와 웹훅의 로그를 확인합니다.

## service role key 재발급

`SUPABASE_SERVICE_ROLE_KEY`가 채팅이나 문서에 노출된 적이 있으면 Supabase 대시보드에서 새 service role key를 재발급하고 Cloudflare secret을 교체하세요.

```bash
wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npm run cf:deploy
```

새 키가 반영된 뒤 이전 키를 Supabase에서 폐기합니다.

## 카카오 알림톡 · 문자 자동화 (Solapi)

### 1) 관리자 카카오 알림톡 (권장)

새 예약 요청, 새 레슨 견적 요청, 새 프로 입점 신청이 들어오면 관리자 카카오톡으로 알림톡이 발송됩니다. `SMS_NOTIFICATIONS_ENABLED`와 분리되어 있어 고객 문자 발송 없이 **관리자 카톡 알림만 단독으로** 켤 수 있습니다.

1. 카카오 비즈니스 채널 개설(사업자등록증 필요) 후 [Solapi](https://solapi.com) 콘솔에 채널 연동 → `PF ID`(`KA01PF...`) 확인
2. Solapi 콘솔 → 알림톡 템플릿 등록(아래 문구 그대로 등록 권장) → 검수 승인 후 `Template ID`(`KA01TP...`) 확인

```text
[100투더퓨처 관리자 알림]

구분: #{구분}
신청자: #{이름}
연락처: #{연락처}
내용: #{내용}

관리자 페이지에서 확인해 주세요.
```

(선택) 버튼 추가 시: 웹링크 버튼 `관리자 페이지 열기` → `https://100tothefuture.com/admin`

3. Cloudflare Worker 시크릿 등록 (재배포 불필요):

```bash
wrangler secret put KAKAO_ALIMTALK_ENABLED          # true
wrangler secret put ADMIN_NOTIFICATION_PHONE        # 01012345678 (여러 명이면 콤마 구분)
wrangler secret put SOLAPI_API_KEY
wrangler secret put SOLAPI_API_SECRET
wrangler secret put SOLAPI_KAKAO_PF_ID              # KA01PF...
wrangler secret put SOLAPI_KAKAO_ADMIN_TEMPLATE_ID  # KA01TP...
# (선택) 알림톡 실패 시 문자 대체발송까지 켜려면 발신번호도 등록
wrangler secret put SOLAPI_SENDER
```

등록 후 `/admin` 상단의 **테스트 알림톡 보내기** 버튼으로 즉시 수신 여부를 확인할 수 있습니다.

### 2) 고객·관리자 문자(SMS/LMS) 자동 발송

현재 코드는 Solapi SMS 발송도 지원합니다. 아래 값이 모두 들어 있고 `SMS_NOTIFICATIONS_ENABLED=true`이면 예약 접수, 예약 상태 변경, 사용자 취소 시 고객에게 문자가 발송됩니다. (`KAKAO_ALIMTALK_ENABLED=true`가 켜져 있으면 관리자에게는 중복 방지를 위해 알림톡만 발송됩니다.)

```bash
wrangler secret put SMS_NOTIFICATIONS_ENABLED
wrangler secret put SOLAPI_API_KEY
wrangler secret put SOLAPI_API_SECRET
wrangler secret put SOLAPI_SENDER
wrangler secret put ADMIN_NOTIFICATION_PHONE
```

운영 DB에는 `notification_logs`와 `app_push_tokens` 테이블을 추가해야 합니다. 기존 Supabase 프로젝트는 `supabase/schema.sql`의 알림 테이블/인덱스/RLS 부분을 SQL Editor에서 한 번 실행하세요.

앱 출시를 고려한 구조:

- 모든 알림 이벤트는 `notification_logs`에 채널별로 남습니다.
- 현재 채널은 `webhook`, `sms`입니다.
- 앱 로그인과 푸시 토큰이 생기면 `app_push_tokens`를 기준으로 `push` 채널을 추가하면 됩니다.
- 고객 식별은 초기에는 연락처 기준이고, 앱 계정 도입 후 `recipient_user_id`로 이전할 수 있습니다.
