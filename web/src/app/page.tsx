"use client";

// 홈: 큰 인사 + 검색바 → 지역 칩(탐색으로) → 신화 여행 입구(검정 배너) → "지금 가기 좋은 곳"
// 제목 크기·간격은 신화 여행 화면과 같게(SectionHeading) 맞췄습니다.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SearchBar } from "@/components/SearchBar";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotCard } from "@/components/SpotCard";
import { ThemeChips } from "@/components/ThemeChips";
import { useLang } from "@/hooks/useLang";
import { buildQuery } from "@/lib/format";
import { regionLabel } from "@/lib/i18n";
import { MYTH_REGIONS } from "@/lib/myth-regions";
import { findSpots } from "@/lib/spots";

export default function HomePage() {
  const router = useRouter();
  const { lang, t } = useLang();
  // 임시 데이터의 앞쪽 6건 (3일차에 서버에서 받아 옵니다)
  const recommended = findSpots().slice(0, 6);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-16 px-4 pt-10 md:space-y-24 md:pt-20 lg:px-12">
      <section className="space-y-8">
        <SectionHeading level={1} eyebrow={t.tagline} title={t.greeting} body={t.description} />
        <Reveal intro delay={600} className="max-w-2xl">
          <SearchBar onSearch={(q) => router.push(`/explore${buildQuery({ q })}`)} />
        </Reveal>
      </section>

      <section className="space-y-6">
        <SectionHeading title={t.regionsTitle} />
        <Reveal intro delay={700}>
          <ThemeChips
            themes={MYTH_REGIONS}
            onSelect={(region) => router.push(`/explore${buildQuery({ region })}`)}
            labelOf={(r) => regionLabel(lang, r)}
            ariaLabel={t.regionsTitle}
          />
        </Reveal>
      </section>

      {/* 이 서비스의 주제인 신화 여행으로 들어가는 입구. 신화 화면 첫 장면과 같은 문장·검정 바탕을 씁니다. */}
      <Reveal className="rounded-[32px] bg-ink p-8 text-white md:p-14">
        <p className="text-sm font-semibold text-white/50">{t.myth.eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{t.myth.title}</h2>
        <p className="mt-5 max-w-xl whitespace-pre-line text-white/70 md:text-lg">{t.myth.body}</p>
        <Link
          href="/myth"
          className="mt-8 inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3 font-bold text-ink hover:bg-white/90"
        >
          {t.myth.cta} <ArrowRight size={18} aria-hidden />
        </Link>
      </Reveal>

      <section className="space-y-6">
        <SectionHeading title={t.recommendedTitle} />
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 pt-1 lg:-mx-12 lg:px-12">
          {recommended.map((spot, i) => (
            <Reveal key={spot.id} delay={i * 100} className="w-64 shrink-0 snap-start md:w-72">
              <SpotCard spot={spot} className="h-full" />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
