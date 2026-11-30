"use client";

// 왼쪽은 패키지 목록(누르면 펼쳐짐), 오른쪽은 고른 패키지의 일정을 휴대폰 화면처럼 보여 줍니다.
// 선택 상태만 다루므로 서버를 부르지 않습니다.
import { useState } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import { MYTH_PACKAGES, countStops, formatWon, periodLabel } from "@/lib/myth-packages";

export function MythPackageTabs() {
  const [selectedId, setSelectedId] = useState(MYTH_PACKAGES[0].id);
  const selected = MYTH_PACKAGES.find((p) => p.id === selectedId) ?? MYTH_PACKAGES[0];

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <ul className="space-y-2" aria-label="신화 여행 패키지">
        {MYTH_PACKAGES.map((pkg) => {
          const active = pkg.id === selected.id;
          return (
            <li key={pkg.id}>
              <button
                type="button"
                onClick={() => setSelectedId(pkg.id)}
                aria-pressed={active}
                className={`w-full rounded-card px-5 py-4 text-left transition-colors ${
                  active ? "bg-surface shadow-sm" : "hover:bg-surface/60"
                }`}
              >
                <span className={`block text-lg font-bold ${active ? "text-ink" : "text-muted"}`}>
                  {pkg.title}
                </span>
                {active && (
                  <span className="mt-2 block space-y-3">
                    <span className="block text-muted">{pkg.summary}</span>
                    <span className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-pill bg-secondary/10 px-3 py-1 font-medium text-secondary">
                        {periodLabel(pkg.nights)}
                      </span>
                      <span className="rounded-pill bg-secondary/10 px-3 py-1 font-medium text-secondary">
                        장소 {countStops(pkg)}곳
                      </span>
                      {pkg.season && (
                        <span className="rounded-pill bg-primary/10 px-3 py-1 font-medium text-primary">
                          {pkg.season}
                        </span>
                      )}
                    </span>
                    <span className="block text-xl font-extrabold">
                      {formatWon(pkg.price)}
                      <span className="ml-1 text-sm font-medium text-muted">1인 · 예시 가격</span>
                    </span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* 휴대폰 모양 틀 안에 일정 타임라인 */}
      <div className="mx-auto w-full max-w-[320px] rounded-[40px] border-8 border-ink bg-surface p-4 shadow-xl">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-pill bg-line" aria-hidden />
        <p className="text-xs font-semibold text-secondary">{selected.myth}</p>
        <h3 className="mt-1 text-lg font-extrabold">{selected.title}</h3>
        <ol className="mt-4 space-y-4">
          {selected.days.map((d) => (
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
    </div>
  );
}
