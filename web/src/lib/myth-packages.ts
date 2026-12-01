// 제주 신화 여행 패키지 화면(/myth)에 쓰는 글과 예시 상품.
// 학습용 샘플이라 서버 없이 이 파일 한 곳에 모았습니다. 실제 판매 상품이 아니며 가격·일정은 예시입니다.
// 신화 내용은 "전해진다"는 이야기로만 적고, 장소는 실제로 찾아갈 수 있는 곳만 넣었습니다.

export type MythStop = { time: string; place: string; story: string };
export type MythDay = { day: number; title: string; stops: MythStop[] };
export type MythPackage = {
  id: string;
  title: string;
  myth: string;
  nights: number;
  price: number;
  summary: string;
  season?: string;
  days: MythDay[];
};
export type MythGod = { name: string; role: string; story: string; places: string[] };

export const MYTH_COPY = {
  badge: "학습용 샘플 화면",
  // 첫 화면 제목. 스크롤하면 한 줄씩 나타나고, 마무리에서 같은 문장을 다시 말합니다.
  heroLines: ["일만팔천 신이 사는 섬,", "신화를 따라", "걷는 제주"],
  heroBody: "섬을 빚은 거인 여신부터 바람을 몰고 오는 바다의 여신까지.\n이야기가 시작된 자리로 찾아가는 여행을 골라 보세요.",
  heroCta: "신화 여행 둘러보기",
  packagesTitle: "어떤 신화 속으로\n들어가 볼까요?",
  statement: "일만팔천 신의 이야기,\n이제는 걸어서 만나요",
  godsTitle: "제주를 지키는 신들",
  godsBody: "제주에는 마을마다 신당이 있고, 신의 내력을 노래하는 본풀이가 전해집니다.",
  storiesTitle: "제주에 전해지는\n스무 가지 이야기",
  storiesBody: "신의 내력을 노래하는 본풀이부터 바위와 폭포에 얽힌 전설까지. 카드를 펼쳐 이야기를 읽어 보세요.",
  storiesNotice:
    "제목은 제주특별자치도 '제주신화정보' 공공데이터에서 골랐고, 줄거리는 수업용으로 짧게 요약한 것입니다. 사진은 위키미디어 공용의 CC0 · 퍼블릭 도메인 사진입니다.",
  placesTitle: "신화가 깃든 자리",
  placesBody: "패키지에서 들르는 장소들입니다. 이야기가 시작된 곳을 직접 걸어 봅니다.",
  stepsTitle: "여행은 이렇게 흘러가요",
  darkTitle: "음력 2월,\n영등할망을 맞으러",
  darkBody: "바람의 여신이 머무는 보름 동안, 바닷가 마을은 굿과 함께 한 해의 풍요를 빕니다.\n이 시기에만 떠나는 여행입니다.",
  closingCta: "처음부터 다시 고르기",
  notice: "이 화면은 수업용 예시입니다. 상품·가격·일정은 실제로 판매하지 않습니다.",
};

export type MythPlace = { place: string; story: string; myth: string };

/** 모든 패키지의 들르는 장소를 처음 나온 순서대로, 겹치지 않게 모읍니다(장소 카드 줄에 씀). */
export function mythPlaces(packages: MythPackage[]): MythPlace[] {
  const seen = new Set<string>();
  const places: MythPlace[] = [];
  for (const pkg of packages) {
    for (const day of pkg.days) {
      for (const stop of day.stops) {
        if (seen.has(stop.place)) continue;
        seen.add(stop.place);
        places.push({ place: stop.place, story: stop.story, myth: pkg.myth });
      }
    }
  }
  return places;
}

export const MYTH_GODS: MythGod[] = [
  {
    name: "설문대할망",
    role: "섬을 빚은 거인 여신",
    story: "치마폭에 흙을 날라 제주 섬과 한라산을 만들었다고 전해집니다.",
    places: ["제주돌문화공원", "한라산 영실"],
  },
  {
    name: "고·양·부 삼신인",
    role: "탐라를 연 세 사람",
    story: "땅속에서 솟아나 바다 건너온 세 공주와 혼인하고 탐라를 열었다고 합니다.",
    places: ["삼성혈", "혼인지"],
  },
  {
    name: "영등할망",
    role: "바람을 몰고 오는 바다의 여신",
    story: "음력 2월 초하루에 찾아와 바다에 씨를 뿌리고 보름께 떠난다고 전해집니다.",
    places: ["칠머리당", "귀덕 복덕개"],
  },
  {
    name: "백주또",
    role: "신들의 어머니",
    story: "송당 마을의 본향신으로, 많은 자식 신들이 제주 곳곳의 마을신이 되었다고 합니다.",
    places: ["송당 본향당"],
  },
];

export const MYTH_PACKAGES: MythPackage[] = [
  {
    id: "seolmundae",
    title: "설문대할망 창조 신화 길",
    myth: "설문대할망",
    nights: 2,
    price: 389000,
    summary: "거인 여신이 빚은 섬의 큰 풍경을 따라갑니다.",
    days: [
      {
        day: 1,
        title: "여신을 만나는 날",
        stops: [
          { time: "오후", place: "제주돌문화공원", story: "설문대할망과 오백장군 이야기를 담은 공원" },
        ],
      },
      {
        day: 2,
        title: "오백 아들의 바위",
        stops: [
          { time: "오전", place: "한라산 영실 코스", story: "어머니를 그리다 바위가 된 오백장군" },
          { time: "오후", place: "산방산", story: "한라산 봉우리를 뽑아 던졌다는 산" },
        ],
      },
      {
        day: 3,
        title: "등잔을 올린 자리",
        stops: [{ time: "오전", place: "성산일출봉", story: "할망이 등잔을 올렸다는 등경돌 이야기" }],
      },
    ],
  },
  {
    id: "samseong",
    title: "탐라 개국 신화 여행",
    myth: "고·양·부 삼신인",
    nights: 1,
    price: 219000,
    summary: "섬나라 탐라가 시작된 땅과 혼례의 연못을 찾아갑니다.",
    days: [
      {
        day: 1,
        title: "세 사람이 솟아난 땅",
        stops: [
          { time: "오후", place: "삼성혈", story: "고·양·부 세 신인이 솟아났다는 구멍" },
          { time: "저녁", place: "제주목 관아", story: "탐라 이후 제주의 중심이던 자리" },
        ],
      },
      {
        day: 2,
        title: "바다 건너온 세 공주",
        stops: [{ time: "오전", place: "혼인지", story: "세 신인과 세 공주가 혼례를 올렸다는 연못" }],
      },
    ],
  },
  {
    id: "yeongdeung",
    title: "바람의 여신 영등할망",
    myth: "영등할망",
    nights: 2,
    price: 359000,
    summary: "여신이 들어오는 포구에서 떠나는 섬까지 함께 걷습니다.",
    season: "음력 2월 한정",
    days: [
      {
        day: 1,
        title: "여신이 들어오는 포구",
        stops: [{ time: "오후", place: "귀덕 복덕개", story: "영등할망이 제주에 들어온다는 포구" }],
      },
      {
        day: 2,
        title: "굿으로 맞는 바람",
        stops: [{ time: "오전", place: "칠머리당", story: "유네스코 인류무형문화유산 칠머리당 영등굿" }],
      },
      {
        day: 3,
        title: "여신을 배웅하는 섬",
        stops: [{ time: "오전", place: "우도", story: "영등할망이 제주를 떠나는 길목" }],
      },
    ],
  },
];

export const MYTH_STEPS = [
  { title: "신화 고르기", body: "마음이 가는 이야기를 하나 고릅니다." },
  { title: "이야기 듣기", body: "출발 전, 그 신의 본풀이를 짧게 읽어 봅니다." },
  { title: "그 자리 걷기", body: "이야기가 시작된 장소를 하루에 한두 곳씩 천천히 걷습니다." },
];

/** 389000 → "389,000원" */
export function formatWon(price: number): string {
  return `${Math.round(price).toLocaleString("ko-KR")}원`;
}

/** 0 → "당일", 2 → "2박 3일" */
export function periodLabel(nights: number): string {
  return nights <= 0 ? "당일" : `${nights}박 ${nights + 1}일`;
}

/** 일정 전체에 들르는 장소 수 */
export function countStops(pkg: MythPackage): number {
  return pkg.days.reduce((sum, d) => sum + d.stops.length, 0);
}
