"use client";

// 토스의 "글은 스크롤, 휴대폰 화면은 고정" 구간을 따라 했습니다.
// 넓은 화면: 왼쪽 패키지 글을 스크롤하면 오른쪽에 고정된 휴대폰 속 일정이 차례로 바뀝니다.
// 좁은 화면: 고정하면 화면을 다 가리므로 패키지마다 휴대폰 화면을 바로 아래에 보여 줍니다.
import { useCallback, useRef } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import { useActiveIndex } from "@/hooks/useActiveIndex";
import { MYTH_PACKAGES, countStops, formatWon, periodLabel, type MythPackage } from "@/lib/myth-packages";

export function MythPackageTabs() {
  const blockRefs = useRef<(HTMLLIElement | null)[]>([]);
  const getBlocks = useCallback(() => blockRefs.current, []);
  const activeIndex = useActiveIndex(getBlocks);
  const active = MYTH_PACKAGES[activeIndex] ?? MYTH_PACKAGES[0];

  // 오른쪽 점을 누르면 그 패키지 글로 이동합니다(움직임 줄이기 설정이면 바로 이동).
  const goTo = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    blockRefs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="md:grid md:grid-cols-2 md:gap-12">
      <ol aria-label="신화 여행 패키지">
        {MYTH_PACKAGES.map((pkg, i) => {
          const isActive = i === activeIndex;
          return (
            <li
              key={pkg.id}
              ref={(el) => {
                blockRefs.current[i] = el;
              }}
              className="py-8 md:flex md:min-h-[75vh] md:items-center md:py-0"
            >
              <div
                className={`space-y-4 transition-opacity duration-500 ${isActive ? "opacity-100" : "md:opacity-25"}`}
              >
                <p className="text-sm font-semibold text-secondary">
                  {String(i + 1).padStart(2, "0")} · {pkg.myth}
                </p>
                <h3 className="text-2xl font-extrabold md:text-3xl">{pkg.title}</h3>
                <p className="text-muted md:text-lg">{pkg.summary}</p>
                <PackageChips pkg={pkg} />
                <p className="text-2xl font-extrabold">
                  {formatWon(pkg.price)}
                  <span className="ml-1 text-sm font-medium text-muted">1인 · 예시 가격</span>
                </p>
                <div className="pt-4 md:hidden">
                  <ItineraryPhone pkg={pkg} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hidden md:block">
        <div className="sticky top-20 space-y-4 py-6">
          <ItineraryPhone pkg={active} />
          <div className="flex justify-center gap-2" aria-label="패키지 위치">
            {MYTH_PACKAGES.map((pkg, i) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${pkg.title}로 이동`}
                aria-current={i === activeIndex ? "true" : undefined}
                className={`h-2 rounded-pill transition-all ${
                  i === activeIndex ? "w-6 bg-primary" : "w-2 bg-ink/20 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PackageChips({ pkg }: { pkg: MythPackage }) {
  return (
    <div className="flex flex-wrap gap-2 text-sm">
      <span className="rounded-pill bg-secondary/10 px-3 py-1 font-medium text-secondary">
        {periodLabel(pkg.nights)}
      </span>
      <span className="rounded-pill bg-secondary/10 px-3 py-1 font-medium text-secondary">
        장소 {countStops(pkg)}곳
      </span>
      {pkg.season && (
        <span className="rounded-pill bg-primary/10 px-3 py-1 font-medium text-primary">{pkg.season}</span>
      )}
    </div>
  );
}

/** 휴대폰 모양 틀 안에 일정 타임라인 */
function ItineraryPhone({ pkg }: { pkg: MythPackage }) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[40px] border-8 border-ink bg-surface p-4 shadow-xl">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-pill bg-line" aria-hidden />
      <p className="text-xs font-semibold text-secondary">{pkg.myth}</p>
      <p className="mt-1 text-lg font-extrabold">{pkg.title}</p>
      <ol className="mt-4 space-y-4">
        {pkg.days.map((d) => (
          <li key={d.day}>
            <p className="text-sm font-bold">
              <span className="text-primary">{d.day}일차</span> · {d.title}
            </p>
            <ul className="mt-2 space-y-2 border-l-2 border-line pl-3">
              {d.stops.map((s) => (
                <li key={s.place} className="text-sm">
                  <span className="flex items-center gap-1 font-semibold">
                    <MapPin size={14} className="text-secondary" aria-hidden />
                    {s.place}
                    <span className="ml-auto text-xs font-normal text-muted">{s.time}</span>
                  </span>
                  <span className="block text-xs text-muted">{s.story}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <a
        href="#closing"
        className="mt-5 flex items-center justify-center gap-1 rounded-pill bg-primary py-3 text-sm font-bold text-white hover:bg-primary-dark"
      >
        이 여행 알아보기 <ChevronRight size={16} aria-hidden />
      </a>
    </div>
  );
}
