import type { Metadata } from "next";

// 화면 파일(page.tsx)이 "use client" 라서, 제목·설명은 이 layout 에서 지정합니다.
export const metadata: Metadata = {
  title: "관광지 상세",
  description: "제주 관광지의 사진, 소개, 위치를 확인하세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // 폭 제한은 화면마다 정합니다(app/layout.tsx 참고). 탐색·상세는 가운데 정렬된 기본 폭을 씁니다.
  return <div className="mx-auto w-full max-w-6xl px-4 pt-6 md:pt-10 lg:px-12">{children}</div>;
}
