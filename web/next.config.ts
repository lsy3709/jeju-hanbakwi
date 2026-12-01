import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// 휴대폰에서 개발 서버를 열 때(http://내PC IP:3000) 쓰는 주소들.
// Next.js 개발 서버는 localhost 가 아닌 주소에서 온 개발용 요청(_next/…)을 기본으로 막습니다.
// 막히면 화면 HTML 만 오고 자바스크립트가 돌지 않아, 휴대폰에서는 오류가 뜨거나 내용이 비어 보입니다.
// IP 는 와이파이·실습실마다 바뀌므로 적어 두지 않고, 이 PC 의 내부 네트워크 IPv4 주소를 그때그때 읽습니다.
// (개발 서버에서만 쓰는 설정입니다. 배포한 사이트에는 영향이 없습니다.)
function localNetworkHosts(): string[] {
  return Object.values(networkInterfaces())
    .flat()
    .filter((net) => net && net.family === "IPv4" && !net.internal)
    .map((net) => net!.address);
}

// 교재용으로 설정을 최소로 유지합니다.
const nextConfig: NextConfig = {
  allowedDevOrigins: localNetworkHosts(),
  // 링크로 들어오거나 주소만 쳐서 들어온 사람은 언제나 신화 여행 화면에서 시작합니다.
  // 307(임시)로 둬서, 나중에 시작 화면을 바꿔도 브라우저가 옛 이동을 기억하지 않게 했습니다.
  // 예전 홈 화면(검색·지역·추천)은 /home 으로 옮겼고, 머리말의 서비스 이름을 누르면 갑니다.
  async redirects() {
    return [{ source: "/", destination: "/myth", permanent: false }];
  },
  // Tailwind CSS v4 를 Turbopack 에서 처리하는 설정 (create-next-app 이 만들어 준 그대로)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
