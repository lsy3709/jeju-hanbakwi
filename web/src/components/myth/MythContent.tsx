"use client";

// 신화 여행 화면(/myth)의 본문. 화면 구성 설명은 app/myth/page.tsx 에 있습니다.
// 이야기·패키지·신은 서버(GET /myth/...)에서 받아 오고(hooks/useMythData), 화면 문구는 lib/myth-packages.ts 의 MYTH_COPY 를 씁니다.
// 서버가 꺼져 있어도 문구로만 된 구역(첫 화면 · 큰 문장 · 여행 흐름 · 마무리)은 그대로 보입니다.
import { MythPackageTabs } from "@/components/MythPackageTabs";
import { MythSection } from "@/components/MythSection";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SectionProgress, type ProgressItem } from "@/components/SectionProgress";
import { Empty, ErrorState, Loading } from "@/components/States";
import { WordReveal } from "@/components/WordReveal";
import { MythClosing } from "@/components/myth/MythClosing";
import { MythGods } from "@/components/myth/MythGods";
import { MythHero } from "@/components/myth/MythHero";
import { MythPlaces } from "@/components/myth/MythPlaces";
import { MythStatement } from "@/components/myth/MythStatement";
import { MythStories } from "@/components/myth/MythStories";
import { useMythData } from "@/hooks/useMythData";
import { MYTH_COPY, MYTH_STEPS } from "@/lib/myth-packages";

// 왼쪽 진행 표시에 나오는 구역. id 는 각 구역의 id 와 같아야 합니다.
const SECTIONS: ProgressItem[] = [
  { id: "intro", label: "처음" },
  { id: "packages", label: "패키지" },
  { id: "statement", label: "걸어서 만나는 신화" },
  { id: "gods", label: "제주의 신들" },
  { id: "stories", label: "스무 가지 이야기" },
  { id: "places", label: "신화가 깃든 자리" },
  { id: "steps", label: "여행 흐름" },
  { id: "season", label: "음력 2월 한정" },
  { id: "closing", label: "마무리" },
];

export function MythContent() {
  const { state, retry } = useMythData();
  const data = state.status === "ready" ? state.data : null;

  return (
    // break-keep: 한국어 낱말이 중간에서 끊기지 않게 합니다(좁은 화면).
    <div className="break-keep">
      <SectionProgress items={SECTIONS} />

      <MythHero />

      <MythSection id="packages" tone="sand">
        <WordReveal text={MYTH_COPY.packagesTitle} className="text-3xl font-bold leading-snug md:text-5xl" />
        {state.status === "loading" && <Loading text="신화 여행을 불러오는 중이에요..." />}
        {state.status === "error" && <ErrorState message={state.message} onRetry={retry} />}
        {data && (data.packages.length > 0 ? <MythPackageTabs packages={data.packages} /> : <Empty title="아직 준비된 신화 여행이 없어요." />)}
      </MythSection>

      <MythStatement />
      {/* 신들 · 이야기 · 장소는 서버 데이터로만 이루어져 있어서, 다 받은 뒤에만 보여 줍니다.
          (불러오는 중 · 오류는 위 패키지 구역 한 곳에서만 알려서 같은 안내가 여러 번 나오지 않게 합니다) */}
      {data && data.gods.length > 0 && <MythGods gods={data.gods} />}
      {/* 검정(신들) → 흰색(이야기 카드) → 모래색(장소) 순으로 바탕이 번갈아 바뀝니다. */}
      {data && <MythStories stories={data.stories} />}
      {data && data.packages.length > 0 && <MythPlaces packages={data.packages} />}

      <MythSection id="steps">
        <WordReveal text={MYTH_COPY.stepsTitle} className="text-3xl font-bold md:text-5xl" />
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {MYTH_STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal className="space-y-2">
                <span className="text-5xl font-bold text-ink/15">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </MythSection>

      <MythSection id="season" tone="sand">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="space-y-5">
            <p className="text-sm font-semibold text-muted">음력 2월 한정</p>
            <WordReveal text={MYTH_COPY.darkTitle} className="text-3xl font-bold leading-snug md:text-5xl" />
            <p className="whitespace-pre-line text-muted md:text-lg">{MYTH_COPY.darkBody}</p>
            <a
              href="#packages"
              className="inline-flex rounded-pill border border-ink/20 px-5 py-2.5 text-sm font-bold hover:bg-ink/5"
            >
              패키지 일정 보기
            </a>
          </div>
          <Reveal>
            <PhotoSlot label="칠머리당 영등굿" className="aspect-[4/3] rounded-[28px]" />
          </Reveal>
        </div>
      </MythSection>

      <MythClosing packages={data?.packages ?? []} gods={data?.gods ?? []} />
    </div>
  );
}
