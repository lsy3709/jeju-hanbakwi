"use client";

// 화면 왼쪽 가장자리의 세로 진행 표시(토스 첫 화면의 왼쪽 막대).
// 지금 보고 있는 구역은 길고 주황색, 나머지는 짧고 회색입니다. 누르면 그 구역으로 갑니다.
// 본문(최대 1152px) 옆에 여백이 생기는 아주 넓은 화면(xl, 1280px 이상)에서만 보입니다.
import { useCallback } from "react";
import { useActiveIndex } from "@/hooks/useActiveIndex";

export type ProgressItem = { id: string; label: string };

export function SectionProgress({ items }: { items: ProgressItem[] }) {
  const getSections = useCallback(() => items.map((it) => document.getElementById(it.id)), [items]);
  const active = useActiveIndex(getSections);

  const goTo = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <nav aria-label="페이지 위치" className="fixed left-6 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col gap-3">
        {items.map((it, i) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => goTo(it.id)}
              aria-label={it.label}
              aria-current={i === active ? "true" : undefined}
              title={it.label}
              className={`block w-1 rounded-pill transition-all duration-300 ${
                i === active ? "h-8 bg-primary" : "h-3 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          </li>
        ))}
      </ol>
    </nav>
  );
}
