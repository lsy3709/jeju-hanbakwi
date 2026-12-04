"use client";

// 탐색: 제주의 지역을 고르거나 검색하면, 그곳의 관광지와 거기에 깃든 설화를 사진 카드로 보여 줍니다.
// 이야기는 서버(GET /myth/stories)에서 받고, 지역 묶기는 lib/myth-regions.ts, 검색은 lib/myth-stories.ts 의 순수 함수가 합니다.
// 검색어와 지역은 주소의 쿼리(?q=&region=)와 항상 맞춥니다 → 새로고침하거나 주소를 공유해도 같은 화면이 나옵니다.
import { Suspense, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { SearchBar } from "@/components/SearchBar";
import { SectionHeading } from "@/components/SectionHeading";
import { Empty, ErrorState, Loading } from "@/components/States";
import { StoryCard } from "@/components/StoryCard";
import { ThemeChips } from "@/components/ThemeChips";
import { useLang } from "@/hooks/useLang";
import { useMythStories } from "@/hooks/useMythStories";
import { buildQuery } from "@/lib/format";
import { regionLabel } from "@/lib/i18n";
import { MYTH_REGIONS, parseRegion, regionOf, storiesByRegion } from "@/lib/myth-regions";
import { searchStories } from "@/lib/myth-stories";

// useSearchParams 를 쓰는 화면은 Suspense 로 감싸야 빌드가 통과합니다.
export default function ExplorePage() {
  return (
    <Suspense fallback={<Loading />}>
      <Explore />
    </Suspense>
  );
}

function Explore() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { lang, t } = useLang();
  const { state, retry } = useMythStories();

  // 1) 주소에서 현재 검색어와 지역을 읽습니다(모르는 지역 이름은 전체로).
  const q = searchParams.get("q") ?? "";
  const region = parseRegion(searchParams.get("region"));

  // 2) 바꾸면 주소를 바꿉니다.
  function update(changes: Record<string, string>) {
    router.replace(`${pathname}${buildQuery({ q, region, ...changes })}`, { scroll: false });
  }

  // 3) 받은 이야기를 지역 → 검색어 순으로 거릅니다.
  const stories = state.status === "ready" ? state.stories : null;
  const visible = useMemo(() => (stories ? searchStories(storiesByRegion(stories, region), q) : []), [stories, region, q]);

  return (
    <div className="space-y-6 rounded-card bg-linear-to-b from-day-sky via-sea/35 to-transparent p-4 md:p-8">
      <SectionHeading level={1} title={t.exploreTitle} body={t.exploreBody} className="pb-2" />

      {/* key={q}: 주소의 q 가 바뀌면 입력창도 새로 만들어 글자를 맞춥니다 */}
      {/* 화면을 열면 제목 → 설명 → 검색바 → 지역 칩 순서로 올라옵니다. */}
      <Reveal intro delay={450}>
        <SearchBar key={q} initial={q} onSearch={(text) => update({ q: text })} />
      </Reveal>

      <Reveal intro delay={550}>
        <ThemeChips
          themes={MYTH_REGIONS}
          selected={region ?? ""}
          onSelect={(r) => update({ region: r })}
          labelOf={(r) => regionLabel(lang, r)}
          ariaLabel={t.regionsTitle}
        />
      </Reveal>

      {state.status === "loading" && <Loading />}
      {state.status === "error" && <ErrorState message={state.message} onRetry={retry} />}
      {state.status === "ready" &&
        (visible.length === 0 ? (
          <Empty title={t.noResultTitle} hint={t.noResultHint} />
        ) : (
          <>
            <p className="text-sm text-muted">{t.storyCount(visible.length)}</p>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* 카드는 한 줄(3칸) 안에서 왼쪽부터 차례로 올라옵니다. */}
              {visible.map((story, i) => (
                <Reveal as="li" key={story.id} intro delay={(i % 3) * 120}>
                  <StoryCard
                    story={story}
                    placeFirst
                    regionLabel={regionLabel(lang, regionOf(story))}
                  />
                </Reveal>
              ))}
            </ul>
          </>
        ))}
    </div>
  );
}
