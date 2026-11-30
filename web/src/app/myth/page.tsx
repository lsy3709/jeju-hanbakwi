// 제주 신화 여행 패키지 소개 화면(/myth).
// 토스 첫 화면의 구조를 참고했습니다:
//   큰 첫 화면 → 글은 스크롤·휴대폰 화면은 고정되는 구간 → 소개 카드 → 어두운 강조 구역 → 큰 마무리 문장
//   + 구역이 나타날 때 글이 올라오는 효과, 왼쪽 가장자리의 진행 표시
// 색·모서리·글꼴은 globals.css 토큰만 씁니다. 로고·사진·문구는 가져오지 않았습니다.
import type { Metadata } from "next";
import { Landmark, Mountain, Sprout, Wind } from "lucide-react";
import { MythPackageTabs } from "@/components/MythPackageTabs";
import { Reveal } from "@/components/Reveal";
import { SectionProgress, type ProgressItem } from "@/components/SectionProgress";
import { MYTH_COPY, MYTH_GODS, MYTH_STEPS } from "@/lib/myth-packages";

export const metadata: Metadata = { title: "제주 신화 여행" };

// 신 카드 순서(MYTH_GODS)와 같은 순서의 아이콘
const GOD_ICONS = [Mountain, Landmark, Wind, Sprout];

// 왼쪽 진행 표시에 나오는 구역. id 는 아래 section 의 id 와 같아야 합니다.
const SECTIONS: ProgressItem[] = [
  { id: "intro", label: "처음" },
  { id: "packages", label: "패키지" },
  { id: "gods", label: "제주의 신들" },
  { id: "steps", label: "여행 흐름" },
  { id: "season", label: "음력 2월 한정" },
  { id: "closing", label: "마무리" },
];

export default function MythPage() {
  return (
    // break-keep: 한국어 낱말이 중간에서 끊기지 않게 합니다(좁은 화면).
    <div className="space-y-24 break-keep">
      <SectionProgress items={SECTIONS} />

      {/* 1. 첫 화면: 큰 둥근 카드 + 큰 제목 */}
      <section
        id="intro"
        className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-secondary via-ink to-ink px-6 py-20 text-white md:px-14 md:py-32"
      >
        {/* 오름 능선을 닮은 장식 */}
        <div aria-hidden className="absolute -bottom-24 -right-10 h-72 w-[36rem] rounded-[50%] bg-primary/30 blur-2xl" />
        <div aria-hidden className="absolute -bottom-32 left-10 h-64 w-[28rem] rounded-[50%] bg-secondary/40 blur-2xl" />
        <Reveal className="relative max-w-2xl space-y-6">
          <span className="inline-block rounded-pill bg-white/15 px-3 py-1 text-xs font-semibold">
            {MYTH_COPY.badge}
          </span>
          <h1 className="whitespace-pre-line text-4xl font-extrabold leading-tight md:text-6xl">
            {MYTH_COPY.heroTitle}
          </h1>
          <p className="whitespace-pre-line text-white/80 md:text-lg">{MYTH_COPY.heroBody}</p>
          <a
            href="#packages"
            className="inline-flex rounded-pill bg-primary px-6 py-3 font-bold hover:bg-primary-dark"
          >
            신화 여행 둘러보기
          </a>
        </Reveal>
      </section>

      {/* 2. 글은 스크롤, 휴대폰 화면은 고정: 스크롤하면 패키지가 차례로 바뀜 */}
      <section id="packages" className="scroll-mt-6">
        <Reveal>
          <h2 className="whitespace-pre-line text-3xl font-extrabold leading-snug md:text-4xl">
            {MYTH_COPY.packagesTitle}
          </h2>
        </Reveal>
        <MythPackageTabs />
      </section>

      {/* 3. 신 소개 카드 */}
      <section id="gods" className="scroll-mt-6 space-y-8">
        <Reveal className="space-y-3">
          <h2 className="text-3xl font-extrabold md:text-4xl">{MYTH_COPY.godsTitle}</h2>
          <p className="text-muted">{MYTH_COPY.godsBody}</p>
        </Reveal>
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MYTH_GODS.map((god, i) => {
              const Icon = GOD_ICONS[i] ?? Mountain;
              return (
                <li key={god.name} className="space-y-3 rounded-card border border-line bg-surface p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-pill bg-primary/10 text-primary">
                    <Icon size={22} aria-hidden />
                  </span>
                  <p className="text-xs font-semibold text-secondary">{god.role}</p>
                  <h3 className="text-xl font-bold">{god.name}</h3>
                  <p className="text-sm text-muted">{god.story}</p>
                  <p className="text-xs text-muted">📍 {god.places.join(" · ")}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      {/* 4. 세 단계 */}
      <section id="steps" className="scroll-mt-6 space-y-8">
        <Reveal>
          <h2 className="text-3xl font-extrabold md:text-4xl">{MYTH_COPY.stepsTitle}</h2>
        </Reveal>
        <ol className="grid gap-6 md:grid-cols-3">
          {MYTH_STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal className="space-y-2">
                <span className="text-5xl font-extrabold text-primary/30">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. 어두운 강조 구역 */}
      <section id="season" className="scroll-mt-6 rounded-[32px] bg-ink px-6 py-16 text-white md:px-14 md:py-24">
        <Reveal className="max-w-xl space-y-5">
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            <Wind size={16} aria-hidden /> 음력 2월 한정
          </span>
          <h2 className="whitespace-pre-line text-3xl font-extrabold leading-snug md:text-5xl">
            {MYTH_COPY.darkTitle}
          </h2>
          <p className="whitespace-pre-line text-white/70">{MYTH_COPY.darkBody}</p>
          <a
            href="#packages"
            className="inline-flex rounded-pill border border-white/30 px-5 py-2.5 text-sm font-bold hover:bg-white/10"
          >
            패키지 일정 보기
          </a>
        </Reveal>
      </section>

      {/* 6. 큰 마무리 문장 */}
      <section id="closing" className="scroll-mt-6 border-t border-line pt-16 text-center">
        <Reveal className="space-y-6">
          <h2 className="whitespace-pre-line text-3xl font-extrabold leading-snug md:text-5xl">
            {MYTH_COPY.closingTitle}
          </h2>
          <a
            href="#packages"
            className="inline-flex rounded-pill bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark"
          >
            처음부터 다시 고르기
          </a>
          <p className="text-xs text-muted">{MYTH_COPY.notice}</p>
        </Reveal>
      </section>
    </div>
  );
}
