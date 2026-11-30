"use client";

// 구역이 화면에 들어올 때 글이 아래에서 살짝 올라오며 나타나게 합니다(토스의 등장 효과).
// "움직임 줄이기"를 켠 사람에게는 처음부터 그대로 보여 줍니다(motion-safe).
// 자바스크립트가 돌기 전에는 숨기지 않습니다(useRevealOnScroll).
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, hidden } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
        hidden ? "motion-safe:translate-y-8 motion-safe:opacity-0" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
