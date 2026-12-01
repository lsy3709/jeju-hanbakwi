// 제주 신화 여행 패키지 소개 화면(/myth).
// 토스 첫 화면 구성 분석 문서에서 함께 고른 내용을 반영했습니다:
//   A 고정 첫 화면 → B 패키지(글 스크롤 + 고정 휴대폰) → C 가운데 큰 문장(낱말이 밝아짐, 바탕이 검정으로)
//   → E 제주의 신들(어두운 긴 고정 구역) → 신화·전설 20개 사진 카드(종류 칩으로 거르기) → D 장소 카드 줄(가로로 흐름) → 여행 흐름 → 음력 2월 한정
//   → F 마무리(첫 문장을 다시 말함) + 바닥글
// 구역마다 바탕색(흰색 · 모래색 · 검정)을 번갈아 쓰고, 강조색(주황)은 가격과 패키지 버튼에만 씁니다.
// 넓은 화면에서만 고정 구역을 쓰고, 좁은 화면에서는 내용을 차례대로 쌓습니다.
// 사진은 받기 전까지 단색 "사진 자리"(PhotoSlot)로 둡니다.
import type { Metadata } from "next";
import { MythPackageTabs } from "@/components/MythPackageTabs";
import { MythSection } from "@/components/MythSection";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";
import { SectionProgress, type ProgressItem } from "@/components/SectionProgress";
import { WordReveal } from "@/components/WordReveal";
import { MythClosing } from "@/components/myth/MythClosing";
import { MythGods } from "@/components/myth/MythGods";
import { MythHero } from "@/components/myth/MythHero";
import { MythPlaces } from "@/components/myth/MythPlaces";
import { MythStatement } from "@/components/myth/MythStatement";
import { MythStories } from "@/components/myth/MythStories";
import { MYTH_COPY, MYTH_STEPS } from "@/lib/myth-packages";

export const metadata: Metadata = { title: "제주 신화 여행" };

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

export default function MythPage() {
  return (
    // break-keep: 한국어 낱말이 중간에서 끊기지 않게 합니다(좁은 화면).
    <div className="break-keep">
      <SectionProgress items={SECTIONS} />

      <MythHero />

      <MythSection id="packages" tone="sand">
        <WordReveal text={MYTH_COPY.packagesTitle} className="text-3xl font-bold leading-snug md:text-5xl" />
        <MythPackageTabs />
      </MythSection>

      <MythStatement />
      <MythGods />
      {/* 검정(신들) → 흰색(이야기 카드) → 모래색(장소) 순으로 바탕이 번갈아 바뀝니다. */}
      <MythStories />
      <MythPlaces />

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

      <MythClosing />
    </div>
  );
}
