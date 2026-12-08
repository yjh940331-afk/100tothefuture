# 힉스필드 릴스 — "미래의 나는, 이미 다르다" (매치컷 하이브리드)

> 100투더퓨처 첫 브랜드 영상 · 세로 9:16 · 20초
> 콘셉트: 같은 골퍼의 **현재 자아 ↔ 미래 자아**를 매치컷으로 잇고,
> 그 사이를 "나한테 맞는 프로"가 메운다. 같은 골퍼의 두 피니시를 연결하면
> 브랜드 이름(100타=백=Back to the Future)이 이야기의 결말이 된다.
> 프로 상담·사이트 화면은 "그 변화에 어떻게 접근하는가"를 보여주는 역할.
> 리터럴 타임머신(드로리안·88mph·시계)은 금지 — 시간은 느끼게 하되 보여주지 않는다.

---

## 제작 설정

- 세로 9:16, 20초, 그라운디드 다큐 톤.
- Popcorn에서 스틸 생성 → 동일 인물 참조로 image-to-video.
- 실제 사이트 화면은 녹화(생성 UI 금지). 동작 하나로 압축.
- 한글 자막과 엔드카드는 편집에서 얹는다.
- Popcorn 가이드: https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-popcorn

---

## 공통 프롬프트 (모든 샷 앞에 붙여넣기)

```text
Vertical 9:16, realistic Korean golf brand film, grounded documentary style.
Same recreational Korean golfer, early 30s, in every shot. Two versions of him:
PRESENT SELF — charcoal windbreaker, cream cap no logo, white glove left hand,
slightly tense posture, cooler color grade.
FUTURE SELF — identical face and build, same cap, but a clean ivory half-zip,
relaxed and assured posture, slightly warmer color grade.
Natural expressions, believable golf equipment, subtle film grain.
Deep fairway green, warm ivory, muted brass accents.
Keep action centered with room for Korean captions in post.
No on-screen text, logos, score numbers, or generated phone interfaces.
No mirrors, no sci-fi, no time-machine imagery. One clear action,
one restrained camera move per shot.
```

---

## 샷별 프롬프트 + 자막

### 0–4초 · 자막: **또 104타.**

```text
Macro close-up of a paper golf scorecard resting on a parked golf cart after
the round. The PRESENT SELF, gloved left hand, pauses over the blank total box
with a short pencil, then stops. Slow push-in. Late-afternoon light, soft
fairway behind.
```

### 4–8초 · 자막: **드라이버만 잡으면 오른쪽으로.**

```text
Korean indoor driving range after work. The PRESENT SELF holds the finish of a
driver swing from behind the mat; the ball drifts toward the right edge of the
range screen; he begins to lower the club. Fixed camera, cool overhead light.
```

> **컷 포인트:** 현재 자아가 **클럽을 완전히 내리기 직전**에서 자른다 →
> 다음 컷(미래 자아 피니시 버팀)과 매치컷으로 붙는다.

### 8–12초 · 자막: **미래의 나는, 이미 다르다.**  ← 매치컷 승부처

```text
Same range, same camera height and 35mm framing as the previous shot. The
FUTURE SELF holds a compact, balanced finish — weight through, calm assured
expression — ball flying straight down the center of the range screen. Shoulder
position and club angle in frame match the previous shot's finish. Warmer grade.
Fixed camera.
```

> **기본 편집:** 단독 컷 2개(4–8초 현재 피니시 → 8–12초 미래 피니시)를
> **같은 화면 위치**에서 붙이는 매치컷. 카메라 높이·렌즈·어깨 위치·클럽 각도를
> 맞춰두면 의상·색감이 바뀌어도 같은 사람으로 읽힌다.
> **옵션:** 테스트에서 옆 타석 투샷이 자연스럽게 나오면, 매치컷 직후 **0.5~1초
> 공개 컷**으로만 얹는다. 한 화면이 꼭 필요할 때만 단독 스틸을 합성.
> **내레이션은 이 순간 쉰다** — 타구음이 먼저 들리게.

### 12–15초 · 자막: **내 스윙을 같이 봐줄 프로부터.**

```text
Same range. A golf coach in a plain dark green polo and the PRESENT SELF review
one recorded swing on a tablet; the coach points once at the paused frame.
Over-the-shoulder, tablet angled away from camera. Quiet, focused.
```

### 15–17초 · 자막: **내 조건으로 견적 요청**

> **실제 사이트 녹화.** 동작 하나로 압축 — 프로 상세 화면에서
> **'레슨 견적 요청'을 누르는 순간**까지만.

### 17–20초 · 엔드카드 (편집, 마지막 3초 확보)

> 딥그린 배경, 아이보리 글자, 3초 고정.
> **100타의 미래를 바꾸다 · 백투더퓨처** · `100tothefuture.com`
> (첫 숫자 `104` ↔ 마지막 `100타`가 연결되며 이름의 뜻이 전달된다.)

---

## 내레이션 (담백하게)

> "또 104타. …드라이버만 잡으면 왜 오른쪽으로 갈까."
> — [매치컷 순간: 말 쉼, 타구음 먼저] —
> "…내 스윙을 같이 봐줄 프로부터. 백투더퓨처."

- "또 104타"에만 짧게 아쉬움을 싣는다. 나머지는 담백하게.
- **"미래의 나는, 이미 다르다"는 화면 자막 전용** (내레이션으로 읽지 않는다).
- 엔드카드에서는 음악을 낮추고 "백투더퓨처"만 또렷하게.

---

## 사운드

- 0–4초: 연필이 종이 긁는 소리 → 멈춤의 정적
- 4–8초: 짧은 타구음 + 빗맞은 여운
- 8–12초: **내레이션 쉼 + 깨끗한 타구음** (4–8초 빗맞은 여운과의 대비가 핵심)
- 엔드카드: 음악 다운, 브랜드명 보이스

---

## 8–12초 Popcorn 상세 (스틸)

기본은 **현재/미래 단독 스틸 2장**을 각각 뽑아 매치컷으로 붙이는 것.
아래 투샷 프롬프트는 "옵션 공개 컷"이나 "한 화면 합성"이 필요할 때만 쓴다.

### 단독 컷 매치 기준 (가장 중요)

- 순서: **4–8초 컷의 마지막 프레임 → 8–12초 컷의 첫 프레임**.
- 두 스틸의 **카메라 높이·35mm 프레이밍·프레임 안 어깨 위치·클럽 각도**를 일치.
- **현재 자아를 먼저 생성**하고, 그 **피니시 스틸을 미래 자아의 참조로 직접 업로드**
  (스코어카드 컷이 아니라 피니시 스틸을 참조해야 어깨·클럽 각도가 물린다).
- 스틸에서는 동일인·구도·손·클럽만 비교. **공이 센터로 곧게 가는지는 영상으로
  움직인 뒤 확인** (스틸엔 ball-tracer 넣지 않는다).

### 블록 1 · 현재 자아 — 클럽 내리기 직전 (먼저 생성)

```text
Vertical 9:16 still, realistic documentary photography at a Korean indoor
driving range. Locked eye-level camera, 35mm lens, f/2.8, medium-wide rear
three-quarter angle. Frame the golfer left of center, with the hitting mat
and range screen visible. Recreational Korean golfer in his early 30s,
charcoal windbreaker, unbranded cream cap, white glove on his left hand.
Freeze the instant after a sliced drive just before he lowers the club.
The club is still over his lead shoulder. Slight tension in his shoulders.
Cool gray lighting. One golfer, natural grip, straight and intact club.
No text, graphics, mirror reflections, or visible ball-tracer line.
```

### 블록 2 · 미래 자아 — 같은 위치에서 피니시 유지 (블록 1 스틸 참조)

```text
Use the uploaded present-self still as the reference for both identity and
composition. Keep the exact same face, build, cream cap, left-hand white
glove, hitting bay, camera height, 35mm framing, shoulder position in frame,
and club shaft angle. Change the charcoal windbreaker to an ivory half-zip
and shift the lighting subtly warmer. The same golfer holds a balanced
finish with his weight settled over the lead leg and relaxed shoulders.
Keep the same rear three-quarter view. One golfer, natural grip, intact club.
No text, graphics, mirror reflections, or visible ball-tracer line.
```

### 옵션 투샷 프롬프트 (자연스러울 때만)

```text
Vertical 9:16 photographic still, realistic Korean indoor golf driving range
after work, grounded documentary style, subtle film grain, shot on a 35mm lens
at f2.8, eye-level, slightly wide two-shot.

Foreground-left bay: the PRESENT SELF — recreational Korean golfer, early 30s,
charcoal windbreaker, cream cap with no logo, white glove on the left hand —
seen from slightly behind, club lowered, shoulders a touch tense, graded
cooler (blue-leaning overhead light).

Right bay, one lane over: the FUTURE SELF — the SAME man, identical face and
build, same cream cap, but a clean ivory half-zip — caught at the end of a
compact, balanced finish, weight through, calm assured expression, graded
slightly warmer. A straight ball flight heads down the center of his range
screen.

Both bays read clearly in one frame, separated by a single lane divider.
Deep fairway green on the screens, warm ivory and muted brass accents in the
range interior. Centered composition with headroom for Korean captions in post.

No on-screen text, logos, score numbers, phone interfaces, mirrors, reflections,
or any sci-fi / time-machine imagery. Natural, believable golf equipment.
```

### 네거티브 프롬프트

```text
two different people, mismatched faces, deformed hands, extra fingers, warped
club, duplicate caps of different color, text overlay, scoreboard numbers,
cartoonish, oversaturated, mirror reflection, futuristic, neon
```

---

## 제작 결정 & 테스트 기준

생성 결과를 보고 바로 편집 결정을 내리기 위한 기준.

- **단독 매치컷이 기본 편집.** 두 컷만으로 영상이 성립한다.
- **투샷은 자연스러울 때만** 매치컷 직후 0.5~1초 공개 컷으로 추가. 한 화면이 꼭
  필요할 때만 단독 스틸을 합성.
- **매치컷 순간엔 내레이션을 쉰다** — 타구음이 먼저 들리게.
- **엔드카드는 마지막 3초 확보.** 그래서 실제 화면은 '레슨 견적 요청' 누르는
  동작 하나로 압축했다.
- **숫자 연결 유지:** 첫 `104` ↔ 마지막 `100타의 미래를 바꾸다`가 이름의 뜻을 전달.

**테스트 통과 기준 (두 컷이 "같은 사람"으로 읽히는가):**

1. 카메라 높이·렌즈·어깨 위치·클럽 각도가 두 컷에서 일치하는가.
2. 의상·색감이 달라도 얼굴이 동일인으로 읽히는가.
3. 손가락·클럽 왜곡이 없는가.
4. 미래 자아의 공 궤적이 직선으로 센터를 향하는가.
   → 넷 다 통과하면 단독 매치컷으로 확정. 투샷 테스트가 추가로 자연스러우면 보너스 컷.

---

## 표지 · 다음 편

- **릴스 표지 문구:** `미래의 나는, 몇 타를 칠까?`
- **다음 편:** "첫 골프 레슨, 결제 전 확인할 4가지"
  - 같은 배우 유지. 브랜드 편이 "나한테 맞는 프로를 찾고 싶다"는 생각을 만들면,
    다음 편이 "상담할 때 뭘 물어보지?"에 답한다.
  - 오프닝: 같은 배우가 연습장에 도착해
    **"첫 시간에 제 드라이버부터 봐주실 수 있나요?"**라고 묻는 장면 → 두 편이 연결.

---

## 게시 전 체크리스트

- [ ] Edge에서 `@100tothefuture_com` 로그인 (본인 계정 작업)
- [ ] Popcorn 스틸: 현재 자아 → 미래 자아 단독 2장 (레퍼런스 고정, 매치 기준 충족)
- [ ] (옵션) 투샷 스틸 테스트 — 자연스러우면 0.5~1초 공개 컷용
- [ ] image-to-video 변환 (샷당 동작 하나 유지)
- [ ] 15–17초 실제 사이트 녹화 — '레슨 견적 요청' 누르는 동작 하나
- [ ] 매치컷 편집 (내레이션 쉼 + 타구음), 엔드카드 3초, 사운드 믹스
- [ ] 표지 문구 적용 후 게시
