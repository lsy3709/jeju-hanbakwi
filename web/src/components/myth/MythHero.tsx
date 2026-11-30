"use client";

// 패턴 A · 고정 첫 화면.
// 넓은 화면: 큰 사진 카드가 화면에 고정된 채, 스크롤하면 제목이 한 줄씩 나타나고 마지막에 설명과 버튼이 나옵니다.
// 좁은 화면: 고정하지 않고 모두 처음부터 보여 줍니다.
import { useRef } from "react";
import { MYTH_CONTAINER } from "@/components/MythSection";
import { PhotoSlot } from "@/components/PhotoSlot";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { MYTH_COPY } from "@/lib/myth-packages";
import { revealedCount } from "@/lib/scroll";

export function MythHero() {
  const ref = useRef<HTMLElement>(null);
  const desktop = useIsDesktop();
  const progress = useScrollProgress(ref, "pinned");
  const lines = MYTH_COPY.heroLines;
  // 고정 구간의 앞 2/3 동안 제목이 다 나오고, 나머지는 다 나온 화면을 잠시 머물게 합니다.
  const shown = desktop ? revealedCount(progress * 1.5, lines.length) : lines.length;
  const done = shown >= lines.length;

  const fade = (visible: boolean) =>
    `motion-safe:transition motion-safe:duration-700 ${visible ? "opacity-100" : "translate-y-6 opacity-0"}`;

  return (
    <section id="intro" ref={ref} className="scroll-mt-14 bg-surface md:h-[220vh]">
      <div className="py-4 md:sticky md:top-14 md:flex md:h-[calc(100vh-3.5rem)] md:items-center">
        <div className={MYTH_CONTAINER}>
          <div className="relative flex min-h-[70vh] items-end overflow-hidden rounded-[32px] md:h-[calc(100vh-6rem)]">
            <PhotoSlot label="한라산과 오름 능선" tone="brand" labelAt="top" className="absolute inset-0 p-6" />
            <div className="relative max-w-3xl space-y-6 p-6 pb-14 text-white md:p-14">
              <span className="inline-block rounded-pill bg-white/15 px-3 py-1 text-xs font-semibold">
                {MYTH_COPY.badge}
              </span>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl" aria-label={lines.join(" ")}>
                {lines.map((line, i) => (
                  <span key={line} aria-hidden className={`block ${fade(i < shown)}`}>
                    {line}
                  </span>
                ))}
              </h1>
              <div className={`space-y-6 ${fade(done)}`}>
                <p className="whitespace-pre-line text-white/80 md:text-lg">{MYTH_COPY.heroBody}</p>
                <a
                  href="#packages"
                  className="inline-flex rounded-pill bg-white px-6 py-3 font-bold text-ink hover:bg-white/90"
                >
                  {MYTH_COPY.heroCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
