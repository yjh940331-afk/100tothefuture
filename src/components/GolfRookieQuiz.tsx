"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Answer = {
  label: string;
  points: number;
  note: string;
};

type QuizQuestion = {
  prompt: string;
  maxPoints: number;
  answers: Answer[];
};

type ResultTier = {
  min: number;
  title: string;
  badge: string;
  headline: string;
  tease: string;
  cta: string;
  goalKey: string;
};

type GolfRookieQuizProps = {
  sharePath?: string;
  showStandaloneLink?: boolean;
};

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const QUESTIONS: QuizQuestion[] = [
  {
    prompt: "티샷이 숲으로 갔고 공이 안 보입니다. 첫 반응은?",
    maxPoints: 17,
    answers: [
      {
        label: "잠정구 친다고 말하고 다시 친다",
        points: 17,
        note: "룰도 흐름도 챙기는 타입",
      },
      {
        label: "일단 하나 더 치고 조용히 지나간다",
        points: 8,
        note: "마음은 알겠지만 기록지가 울어요",
      },
      {
        label: "멀리건을 눈빛으로 요청한다",
        points: 6,
        note: "친구전에서는 통할 수도 있어요",
      },
      {
        label: "동반자에게 먼저 찾으러 가달라고 한다",
        points: 2,
        note: "카트 분위기가 잠깐 차가워집니다",
      },
    ],
  },
  {
    prompt: "그린 위에서 가장 조심해야 할 행동은?",
    maxPoints: 17,
    answers: [
      {
        label: "동반자 퍼팅 라인을 밟지 않는다",
        points: 17,
        note: "매너 점수는 이미 보기 플레이어",
      },
      {
        label: "공만 빨리 치면 된다",
        points: 7,
        note: "속도는 좋은데 섬세함이 필요해요",
      },
      {
        label: "퍼터로 그린을 콕콕 찍어본다",
        points: 3,
        note: "그린키퍼가 마음속으로 운다",
      },
      {
        label: "남의 볼마커를 살짝 옮겨본다",
        points: 1,
        note: "장난이어도 바로 단속 대상",
      },
    ],
  },
  {
    prompt: "벙커샷을 하고 나온 뒤 제일 자연스러운 마무리는?",
    maxPoints: 16,
    answers: [
      {
        label: "고무래로 발자국과 샷 자국을 정리한다",
        points: 16,
        note: "이 정도면 필드 매너는 합격",
      },
      {
        label: "내 발자국만 대충 덮는다",
        points: 9,
        note: "반은 맞고 반은 아쉬워요",
      },
      {
        label: "모래가 원래 그런 거라고 생각한다",
        points: 4,
        note: "다음 팀에게 작은 숙제를 남김",
      },
      {
        label: "벙커에 오래 있었으니 바로 탈출한다",
        points: 2,
        note: "마음은 탈출했지만 매너가 남았어요",
      },
    ],
  },
  {
    prompt: "필드에서 앞 팀과 간격이 벌어졌습니다. 가장 좋은 선택은?",
    maxPoints: 16,
    answers: [
      {
        label: "루틴을 줄이고 다음 샷 준비를 미리 한다",
        points: 16,
        note: "동반자가 편해지는 골프",
      },
      {
        label: "사진은 예쁘게 찍고 천천히 움직인다",
        points: 7,
        note: "인스타는 살고 경기 흐름은 살짝 흔들림",
      },
      {
        label: "내 차례가 올 때까지 클럽을 안 고른다",
        points: 4,
        note: "카트가 조용히 한숨 쉬는 순간",
      },
      {
        label: "앞 팀도 언젠가 느려질 거라 믿는다",
        points: 2,
        note: "희망은 좋지만 진행은 현실이에요",
      },
    ],
  },
  {
    prompt: "레슨 받을 때 가장 빨리 늘 가능성이 높은 준비물은?",
    maxPoints: 17,
    answers: [
      {
        label: "최근 스윙 영상과 자주 나는 미스 기록",
        points: 17,
        note: "프로가 바로 처방할 수 있어요",
      },
      {
        label: "새 장갑과 자신감",
        points: 9,
        note: "기분은 중요하지만 증거가 더 빨라요",
      },
      {
        label: "유튜브에서 본 레슨 12개",
        points: 6,
        note: "머릿속은 이미 투어 프로",
      },
      {
        label: "오늘은 감으로 해보겠다는 마음",
        points: 3,
        note: "감은 가끔 연습장을 탈출합니다",
      },
    ],
  },
  {
    prompt: "스코어를 줄이는 데 제일 먼저 체크할 숫자는?",
    maxPoints: 17,
    answers: [
      {
        label: "OB, 3퍼트, 어프로치 뒤땅 횟수",
        points: 17,
        note: "이미 원인 분석을 시작했네요",
      },
      {
        label: "드라이버 비거리",
        points: 8,
        note: "중요하지만 전부는 아니에요",
      },
      {
        label: "새 클럽 할인율",
        points: 5,
        note: "지갑은 줄고 스코어는 미정",
      },
      {
        label: "동반자 중 누가 더 많이 웃었는지",
        points: 3,
        note: "추억 점수는 만점입니다",
      },
    ],
  },
];

const RESULT_TIERS: ResultTier[] = [
  {
    min: 92,
    title: "싱글 냄새 나는 고수",
    badge: "90점대 · 상급 매너",
    headline: "룰과 스코어 관리 감각이 이미 안정권이에요",
    tease: "초보라고 말하면 동반자가 믿지 않습니다.",
    cta: "비거리·디테일 원포인트 받기",
    goalKey: "비거리",
  },
  {
    min: 80,
    title: "기본기 탄탄한 보기 플레이어",
    badge: "80점대 · 실전형",
    headline: "룰·매너·연습 포인트가 고르게 잘 잡혀 있어요",
    tease: "약점 1~2가지만 다듬으면 바로 앞자리가 바뀝니다.",
    cta: "약점만 골라 1:1 레슨 받기",
    goalKey: "드라이버",
  },
  {
    min: 60,
    title: "골린이 졸업 직전반",
    badge: "60점대 · 백타 탈출 코앞",
    headline: "방향은 이미 잡혔고, 실전 루틴만 정리하면 빨라요",
    tease: "OB와 뒤땅 2~3개만 줄여도 바로 90대 진입입니다.",
    cta: "100타 탈출 루틴 만들기",
    goalKey: "100타 탈출",
  },
  {
    min: 40,
    title: "성장 잠재력 가득한 초보",
    badge: "40점대 · 기초 점검 추천",
    headline: "지금 기본 순서만 잡으면 가장 빠르게 느는 구간이에요",
    tease: "혼자 헤매기 전에 1회 진단으로 방향부터 잡으면 편합니다.",
    cta: "100타 탈출 기초부터 잡기",
    goalKey: "100타 탈출",
  },
  {
    min: 0,
    title: "오늘부터 시작하는 찐 골린이",
    badge: "입문 단계 · 첫 라운드 준비",
    headline: "스윙보다 편안한 기본기와 필드 생존 매너부터!",
    tease: "친구들에게 점수 공유하고 같이 레슨 시작해보세요.",
    cta: "입문 전용 1:1 레슨 찾기",
    goalKey: "입문",
  },
];

export function GolfRookieQuiz({
  sharePath = "/quiz",
  showStandaloneLink = true,
}: GolfRookieQuizProps) {
  const [selected, setSelected] = useState<(number | null)[]>(() =>
    emptyAnswers(),
  );
  const [active, setActive] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [status, setStatus] = useState("");

  const answeredCount = selected.filter((item) => item !== null).length;
  const isComplete = answeredCount === QUESTIONS.length;
  const isResultVisible = showResult && isComplete;
  const activeQuestion = QUESTIONS[active];
  const activeAnswer = selected[active];
  const score = useMemo(() => calculateScore(selected), [selected]);
  const tier = resultTierFor(score);
  const progress = Math.round(((active + 1) / QUESTIONS.length) * 100);

  function chooseAnswer(answerIndex: number) {
    setSelected((current) =>
      current.map((item, index) => (index === active ? answerIndex : item)),
    );
    setStatus("");
  }

  function move(delta: number) {
    setActive((index) =>
      Math.min(QUESTIONS.length - 1, Math.max(0, index + delta)),
    );
    setStatus("");
  }

  function continueQuiz() {
    if (active === QUESTIONS.length - 1) {
      setShowResult(true);
      setStatus("");
      return;
    }
    move(1);
  }

  function reset() {
    setSelected(emptyAnswers());
    setActive(0);
    setShowResult(false);
    setStatus("");
  }

  async function shareText() {
    const payload = buildSharePayload(score, tier, sharePath);
    if (navigator.share) {
      try {
        await navigator.share(payload);
        setStatus("공유창을 열었어요.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          setStatus("공유를 취소했어요.");
          return;
        }
      }
    }
    await copyToClipboard(`${payload.text}\n${payload.url}`);
  }

  async function copyResult() {
    const payload = buildSharePayload(score, tier, sharePath);
    await copyToClipboard(`${payload.text}\n${payload.url}`);
  }

  async function copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("결과 문구를 복사했어요.");
      return;
    } catch {
      if (fallbackCopy(text)) {
        setStatus("결과 문구를 복사했어요.");
        return;
      }
      setStatus("브라우저가 복사를 막았어요. 문구를 직접 복사해주세요.");
    }
  }

  async function shareImage() {
    try {
      const file = await createResultImage(score, tier);
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({
          title: "골린이 판독기 결과",
          text: `${tier.title} ${score}점`,
          files: [file],
        });
        setStatus("결과 이미지를 공유했어요.");
        return;
      }
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setStatus("스코어카드 결과 이미지를 저장했어요.");
    } catch {
      setStatus("이미지 생성이 잠깐 막혔어요. 문구 공유를 사용해주세요.");
    }
  }

  return (
    <section
      data-testid="golf-rookie-quiz"
      className="border-b border-sand-200 bg-cream py-14 sm:py-20"
    >
      <div className="container-page">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow-club">Golf Level Check · 6 Questions</p>
            <h2 className="mt-1.5 text-2xl font-black tracking-[-0.025em] text-fairway-950 sm:text-3xl">
              골린이 판독기 — 내 골프 센스는 몇 점?
            </h2>
            <p className="mt-1.5 text-sm text-fairway-600 sm:text-base">
              가볍게 6문항만 체크하고 친구들과 점수를 비교해보세요.
            </p>
          </div>
          {showStandaloneLink && (
            <Link
              href="/quiz"
              className="shrink-0 text-sm font-bold text-fairway-800 hover:text-gold-700 hover:underline"
            >
              단독 페이지로 공유하기 →
            </Link>
          )}
        </div>

        <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-card">
          {!isResultVisible ? (
            <div className="p-5 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-serif text-base font-semibold italic text-gold-700">
                  Question 0{active + 1} / 0{QUESTIONS.length}
                </span>
                <span className="text-xs font-bold text-fairway-500">
                  {answeredCount} / {QUESTIONS.length} 응답 완료
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand-100">
                <div
                  className="h-full rounded-full bg-gold-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <h3 className="mt-6 text-xl font-black leading-snug text-fairway-950 sm:text-2xl">
                {activeQuestion.prompt}
              </h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activeQuestion.answers.map((answer, answerIndex) => {
                  const picked = activeAnswer === answerIndex;
                  return (
                    <button
                      key={answer.label}
                      type="button"
                      onClick={() => chooseAnswer(answerIndex)}
                      aria-pressed={picked}
                      className={`group flex min-h-[68px] cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        picked
                          ? "border-fairway-900 bg-fairway-950 text-white shadow-sm"
                          : "border-sand-200 bg-cream/40 text-fairway-950 hover:border-fairway-400 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-serif text-sm font-bold ${
                          picked
                            ? "bg-gold-300 text-fairway-950"
                            : "border border-sand-300 bg-white text-gold-700"
                        }`}
                      >
                        {OPTION_LETTERS[answerIndex]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-extrabold leading-snug sm:text-[15px]">
                          {answer.label}
                        </span>
                        <span
                          className={`mt-1 block text-xs leading-relaxed ${
                            picked ? "text-fairway-200" : "text-fairway-500"
                          }`}
                        >
                          {answer.note}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-sand-200 pt-5">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  disabled={active === 0}
                  className="btn-outline !min-h-10 !px-4"
                >
                  ← 이전
                </button>
                <button
                  type="button"
                  onClick={continueQuiz}
                  disabled={activeAnswer === null}
                  className="btn-primary !min-h-10 !px-6"
                >
                  {active === QUESTIONS.length - 1 ? "결과 확인하기" : "다음 →"}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              {/* 스코어카드 스타일 결과 패널 */}
              <div className="flex flex-col justify-between bg-fairway-950 p-6 text-white sm:p-8">
                <div>
                  <span className="inline-flex rounded-full border border-gold-300/40 bg-white/10 px-3 py-1 text-xs font-bold text-gold-200">
                    {tier.badge}
                  </span>
                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-serif text-6xl font-bold leading-none text-gold-200 sm:text-7xl">
                      {score}
                    </span>
                    <span className="font-serif text-2xl text-fairway-300">
                      / 100
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-black leading-tight text-white">
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fairway-200">
                    {tier.headline}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-gold-200/90">
                  {tier.tease}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <p className="eyebrow-club">Share Scorecard</p>
                <div className="mt-3 select-text rounded-2xl border border-sand-200 bg-cream p-4">
                  <p className="text-sm font-bold leading-relaxed text-fairway-900">
                    나는 100투더퓨처 골린이 판독기 {score}점 — “{tier.title}”.
                    <br />
                    너도 해보고 나한테 스코어카드 제출해!
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={shareText}
                    className="btn-primary !min-h-10 text-xs sm:text-sm"
                  >
                    결과 공유하기
                  </button>
                  <button
                    type="button"
                    onClick={shareImage}
                    className="btn-gold !min-h-10 text-xs sm:text-sm"
                  >
                    스코어카드 저장
                  </button>
                  <button
                    type="button"
                    onClick={copyResult}
                    className="btn-outline !min-h-10 text-xs sm:text-sm"
                  >
                    문구 복사
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    className="btn-outline !min-h-10 text-xs sm:text-sm"
                  >
                    다시 테스트
                  </button>
                </div>

                <div className="mt-5 grid gap-2.5 border-t border-sand-200 pt-5 sm:grid-cols-2">
                  <Link
                    href="/pros/lee-hyun#direct-contact"
                    className="btn-primary !min-h-11 text-xs sm:text-sm"
                  >
                    이현 프로에게 바로 상담
                  </Link>
                  <Link
                    href={`/request?goal=${encodeURIComponent(tier.goalKey)}`}
                    className="btn-outline !min-h-11 text-xs sm:text-sm"
                  >
                    {tier.cta} →
                  </Link>
                </div>

                {status && (
                  <p className="mt-3 text-xs font-bold text-fairway-600">
                    {status}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function emptyAnswers() {
  return QUESTIONS.map(() => null);
}

function calculateScore(selected: (number | null)[]): number {
  let total = 0;
  selected.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) return;
    total += QUESTIONS[questionIndex].answers[answerIndex].points;
  });
  return total;
}

function resultTierFor(score: number) {
  return RESULT_TIERS.find((tier) => score >= tier.min) ?? RESULT_TIERS.at(-1)!;
}

function buildSharePayload(score: number, tier: ResultTier, sharePath: string) {
  const url =
    typeof window === "undefined"
      ? "https://100tothefuture.com/quiz"
      : new URL(sharePath, window.location.origin).toString();

  return {
    title: "100투더퓨처 골린이 판독기 결과",
    text: `나는 골린이 판독기 ${score}점, ${tier.title}. ${tier.tease} 너도 해보고 스코어카드 제출해!`,
    url,
  };
}

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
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

async function createResultImage(score: number, tier: ResultTier) {
  const canvas = document.createElement("canvas");
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context is unavailable");

  ctx.fillStyle = "#f7f4ed";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#0d1f16";
  ctx.fillRect(0, 0, width, 280);
  ctx.fillStyle = "#c7a35a";
  ctx.fillRect(0, 272, width, 8);

  ctx.fillStyle = "#d8bd82";
  ctx.font = "italic 600 32px Georgia, serif";
  ctx.fillText("100 to the Future · Break 100 Club", 72, 108);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 54px Pretendard, sans-serif";
  ctx.fillText("골린이 판독기 스코어카드", 72, 186);

  ctx.fillStyle = "#ffffff";
  roundRect(ctx, 72, 340, 936, 760, 32);
  ctx.fill();
  ctx.strokeStyle = "#e6dfd0";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#142c20";
  ctx.font = "700 180px Georgia, serif";
  ctx.fillText(String(score), 112, 540);
  ctx.fillStyle = "#997233";
  ctx.font = "600 56px Georgia, serif";
  ctx.fillText("/ 100", 340, 534);

  ctx.fillStyle = "#f4ecd9";
  roundRect(ctx, 112, 595, 420, 62, 31);
  ctx.fill();
  ctx.fillStyle = "#674925";
  ctx.font = "800 28px Pretendard, sans-serif";
  ctx.fillText(tier.badge, 144, 636);

  ctx.fillStyle = "#0d1f16";
  ctx.font = "900 58px Pretendard, sans-serif";
  wrapText(ctx, tier.title, 112, 748, 840, 74);
  ctx.fillStyle = "#28573b";
  ctx.font = "700 34px Pretendard, sans-serif";
  wrapText(ctx, tier.headline, 112, 896, 840, 50);
  ctx.fillStyle = "#7d5929";
  ctx.font = "700 30px Pretendard, sans-serif";
  wrapText(ctx, tier.tease, 112, 1004, 840, 44);

  ctx.fillStyle = "#0d1f16";
  roundRect(ctx, 72, 1166, 936, 98, 24);
  ctx.fill();
  ctx.fillStyle = "#f7f4ed";
  ctx.font = "800 30px Pretendard, sans-serif";
  ctx.fillText("100tothefuture.com · 너도 해보고 점수 공유해!", 112, 1226);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((created) => {
      if (created) resolve(created);
      else reject(new Error("Image generation failed"));
    }, "image/png");
  });

  return new File([blob], `100tothefuture-score-${score}.png`, {
    type: "image/png",
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let offsetY = 0;

  words.forEach((word, index) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y + offsetY);
      line = word;
      offsetY += lineHeight;
    } else {
      line = testLine;
    }
    if (index === words.length - 1) {
      ctx.fillText(line, x, y + offsetY);
    }
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
