import type { Metadata } from "next";

// 화면 파일(page.tsx)이 "use client" 라서, 제목은 이 layout 에서 지정합니다.
// 첫 주소 "/" 는 신화 여행으로 넘어가고(next.config.ts), 홈은 이 주소(/home)에 있습니다.
export const metadata: Metadata = { title: "홈" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
