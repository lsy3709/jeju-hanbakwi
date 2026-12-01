// 서비스 이름과 문구를 한 곳에 모았습니다. 브랜드를 바꾸려면 여기만 고치세요.
// 다른 언어의 문구는 lib/i18n.ts 에 있습니다(한국어는 이 파일 값을 그대로 가져갑니다).
export const BRAND = {
  name: "제주섬 설화 이야기",
  tagline: "나만의 제주 여행 길잡이",
  description:
    "취향에 맞는 제주 관광지를 찾아볼 수 있어요.",
  greeting: "어디로 한 바퀴 돌까요?",
};

/** 머리말 왼쪽 서비스 이름을 누르면 가는 곳(홈). 메뉴에 홈이 없어서 이름이 홈으로 가는 길입니다.
 * 첫 주소 "/" 는 신화 여행(/myth)으로 넘어가므로(next.config.ts), 홈은 /home 에 있습니다. */
export const BRAND_HREF = "/home";

// 머리말 가운데 메뉴. 화면을 더하면 여기에 한 줄 추가하고, 이름은 i18n.ts 의 nav 에 언어별로 적습니다.
export const NAV_ITEMS = [
  { href: "/explore", key: "explore" },
  { href: "/myth", key: "myth" },
] as const;
