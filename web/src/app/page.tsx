"use client";

// 홈: 인사 + 한 줄 소개 + 검색바 → 테마 칩 → "지금 가기 좋은 곳"
import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/SearchBar";
import { SpotCard } from "@/components/SpotCard";
import { ThemeChips } from "@/components/ThemeChips";
import { useLang } from "@/hooks/useLang";
import { buildQuery } from "@/lib/format";
import { findSpots, THEMES } from "@/lib/spots";

export default function HomePage() {
  const router = useRouter();
  const { t } = useLang();
  // 임시 데이터의 앞쪽 6건 (3일차에 서버에서 받아 옵니다)
  const recommended = findSpots().slice(0, 6);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 pb-12 pt-6">
      <section className="space-y-4 pt-2">
        <h1 className="text-3xl font-extrabold md:text-4xl">{t.greeting}</h1>
        <p className="text-muted">{t.description}</p>
        <SearchBar onSearch={(q) => router.push(`/explore${buildQuery({ q })}`)} />
      </section>

      <section aria-label={t.themesTitle} className="space-y-3">
        <h2 className="text-lg font-bold">{t.themesTitle}</h2>
        <ThemeChips themes={THEMES} onSelect={(theme) => router.push(`/explore${buildQuery({ theme })}`)} />
      </section>

      <section aria-label={t.recommendedTitle} className="space-y-3">
        <h2 className="text-lg font-bold">{t.recommendedTitle}</h2>
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
          {recommended.map((spot) => (
            <SpotCard key={spot.id} spot={spot} className="w-64 shrink-0 snap-start" />
          ))}
        </div>
      </section>
    </div>
  );
}
