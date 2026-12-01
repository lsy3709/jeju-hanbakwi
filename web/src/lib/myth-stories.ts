// 제주 신화·전설 샘플 데이터 20개 (학습용 더미 데이터).
//
// 어디서 왔나:
//   - 제목은 제주특별자치도 "제주신화정보" 공공데이터(OpenAPI, 182건)에 실린 자료 제목에서 골랐습니다.
//     그 데이터에는 제목·자료형태·저작권자만 있고 줄거리와 장소가 없어서, 줄거리·장소는 널리 전해지는 내용을 짧게 직접 적었습니다.
//     공공데이터에 같은 제목이 없는 것은 publicTitle 을 null 로 두었습니다.
//   - 사진은 저작권 걱정이 없도록 위키미디어 공용의 CC0 · 퍼블릭 도메인 사진만 썼습니다(web/public/myth/stories/).
//     사진은 이야기 장면이 아니라 이야기가 깃든 장소(또는 분위기가 닮은 곳)입니다. alt 에는 사진에 실제로 보이는 것을 적었습니다.
//   - 자세한 출처는 docs/myth-stories.md.
// 신화 내용은 "전해진다"는 말로만 적습니다. 판본마다 이야기가 조금씩 다릅니다.

export type MythKind = "본풀이" | "전설" | "민속신앙";

export type MythImage = {
  src: string;
  alt: string;
  credit: string;
  license: "CC0" | "퍼블릭 도메인";
  sourceUrl: string;
};

export type MythStory = {
  id: string;
  title: string;
  kind: MythKind;
  /** 이야기의 주인공(신·사람) */
  hero: string;
  /** 이야기가 깃든 장소. 특정 장소가 없는 본풀이는 null */
  place: string | null;
  region: "제주시" | "서귀포시" | null;
  summary: string;
  story: string;
  keywords: string[];
  /** 공공데이터 "제주신화정보"에 실린 같은 이야기의 자료 제목. 없으면 null */
  publicTitle: string | null;
  image: MythImage;
};

const COMMONS = "https://commons.wikimedia.org/wiki/File:";

export const MYTH_STORIES: MythStory[] = [
  {
    id: "seolmundae",
    title: "섬을 빚은 설문대할망",
    kind: "전설",
    hero: "설문대할망",
    place: "제주돌문화공원",
    region: "제주시",
    summary: "치마폭에 흙을 날라 제주 섬과 한라산을 만든 거인 여신",
    story:
      "아주 먼 옛날, 키가 하늘에 닿는 설문대할망이 치마폭에 흙을 담아 바다 한가운데 부어 제주 섬을 만들었다고 전해집니다. 치마의 터진 구멍으로 흘러내린 흙이 오름이 되었다고 합니다.",
    keywords: ["창조", "거인", "오름"],
    publicTitle: "설문대할망",
    image: {
      src: "/myth/stories/seolmundae.jpg",
      alt: "제주돌문화공원 풀밭에 줄지어 놓인 오래된 돌 그릇들",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Jeju_Stone_Park_04.jpg`,
    },
  },
  {
    id: "obaek-janggun",
    title: "설문대할망과 오백장군",
    kind: "전설",
    hero: "오백장군",
    place: "한라산 영실기암",
    region: "서귀포시",
    summary: "어머니를 그리워하다 바위가 된 오백 아들",
    story:
      "설문대할망은 오백 아들을 먹이려고 큰 솥에 죽을 쑤다 솥에 빠졌다고 전해집니다. 그 죽을 먹고 나서야 사실을 안 아들들은 슬피 울다 한라산 영실의 바위가 되었다고 합니다.",
    keywords: ["어머니", "바위", "한라산"],
    publicTitle: "설문대할망과 오백장군 전설",
    image: {
      src: "/myth/stories/obaek-janggun.jpg",
      alt: "제주돌문화공원의 높은 돌기둥과 그 둘레에 선 돌 조각들",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Jeju_Stone_Park_07.jpg`,
    },
  },
  {
    id: "deunggyeongdol",
    title: "등잔을 올린 등경돌",
    kind: "전설",
    hero: "설문대할망",
    place: "성산일출봉",
    region: "서귀포시",
    summary: "할망이 바느질할 때 등잔을 올려놓았다는 바위",
    story:
      "설문대할망이 밤에 바느질을 할 때 성산일출봉 바위에 등잔을 올려 불을 밝혔다고 전해집니다. 그 바위를 등잔을 얹은 돌이라 하여 등경돌이라고 부릅니다.",
    keywords: ["등잔", "바느질", "일출"],
    publicTitle: null,
    image: {
      src: "/myth/stories/deunggyeongdol.jpg",
      alt: "성산일출봉 오르는 길가에 우뚝 선 커다란 바위",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Seongsan_Ilchulbong_03.jpg`,
    },
  },
  {
    id: "samseonghyeol",
    title: "땅에서 솟은 세 신인",
    kind: "본풀이",
    hero: "고을나 · 양을나 · 부을나",
    place: "삼성혈",
    region: "제주시",
    summary: "세 구멍에서 솟아나 탐라를 연 세 사람",
    story:
      "한라산 북쪽 땅의 세 구멍에서 고을나·양을나·부을나 세 신인이 솟아났다고 전해집니다. 이들은 사냥을 하며 살다가 바다 건너온 세 공주와 혼인해 탐라를 열었다고 합니다.",
    keywords: ["탐라", "건국", "삼성신화"],
    publicTitle: "삼성혈",
    image: {
      src: "/myth/stories/samseonghyeol.jpg",
      alt: "삼성혈 경내 숲속에 자리한 기와 전각과 잔디밭",
      credit: "Abasaa",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Samseonghyeol_03.JPG`,
    },
  },
  {
    id: "cheonjiwang",
    title: "해와 달이 둘이던 시절",
    kind: "본풀이",
    hero: "대별왕 · 소별왕",
    place: null,
    region: null,
    summary: "두 해와 두 달을 활로 쏘아 하나씩 남긴 형제",
    story:
      "천지왕본풀이에서는 세상이 처음 생길 때 해와 달이 둘씩 떠서 낮에는 뜨겁고 밤에는 추웠다고 전해집니다. 천지왕의 아들 대별왕과 소별왕이 활로 하나씩을 쏘아 떨어뜨려 지금처럼 해와 달이 하나가 되었다고 합니다.",
    keywords: ["천지왕본풀이", "해와 달", "형제"],
    publicTitle: "소별왕과두태양",
    image: {
      src: "/myth/stories/cheonjiwang.jpg",
      alt: "해가 뜨는 봉우리로 알려진, 바다 위의 성산일출봉 분화구",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Seongsan_Ilchulbong_01.jpg`,
    },
  },
  {
    id: "jacheongbi",
    title: "씨앗을 가져온 자청비",
    kind: "본풀이",
    hero: "자청비",
    place: null,
    region: null,
    summary: "하늘에서 오곡 씨앗을 받아 온 농사의 여신",
    story:
      "세경본풀이에 나오는 자청비는 스스로 사랑을 찾아 나선 당찬 여인으로, 하늘에서 오곡 씨앗을 받아 땅에 내려왔다고 전해집니다. 그래서 농사를 돌보는 세경신으로 모셔진다고 합니다.",
    keywords: ["세경본풀이", "농사", "여신"],
    publicTitle: "자청비",
    image: {
      src: "/myth/stories/jacheongbi.jpg",
      alt: "성산일출봉에서 내려다본 풀밭과 바닷가 마을",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Seongsan,_Jeju_Island.jpg`,
    },
  },
  {
    id: "yeongdeung",
    title: "바람을 몰고 오는 영등할망",
    kind: "민속신앙",
    hero: "영등할망",
    place: "우도",
    region: "제주시",
    summary: "음력 2월에 찾아와 바다에 씨를 뿌리고 떠나는 바람의 여신",
    story:
      "영등할망은 음력 2월 초하루에 바다 건너 제주에 들어와 보름 동안 머물며 소라·전복 씨를 뿌린다고 전해집니다. 떠날 때는 우도를 거쳐 나간다고 하여, 바닷가 마을은 영등굿으로 여신을 맞고 보냅니다.",
    keywords: ["바람", "해녀", "영등굿"],
    publicTitle: "영등할망 전설",
    image: {
      src: "/myth/stories/yeongdeung.jpg",
      alt: "푸른 바다 건너편으로 보이는 우도",
      credit: "Abasaa",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Udo_Island_01.JPG`,
    },
  },
  {
    id: "yowang",
    title: "해녀를 지키는 요왕",
    kind: "민속신앙",
    hero: "요왕(용왕)",
    place: null,
    region: null,
    summary: "물질 나가는 해녀의 무사를 비는 바다의 신",
    story:
      "해녀들은 바다 속 요왕(용왕)이 물질하는 사람을 지켜 준다고 믿어 왔다고 전해집니다. 해마다 잠수굿을 열어 한 해 동안 사고 없이 바다에 들고 나기를 빈다고 합니다.",
    keywords: ["해녀", "바다", "잠수굿"],
    publicTitle: null,
    image: {
      src: "/myth/stories/yowang.jpg",
      alt: "제주시에 있는 해녀 조각상",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Statue_of_Haenyeo.jpg`,
    },
  },
  {
    id: "ieodo",
    title: "돌아오지 않는 섬, 이어도",
    kind: "전설",
    hero: "제주의 어부와 해녀",
    place: null,
    region: null,
    summary: "바다로 나간 이들이 머문다는 남쪽 바다의 섬",
    story:
      "제주 사람들은 먼 남쪽 바다 어딘가에 이어도라는 섬이 있어, 바다에 나가 돌아오지 못한 이들이 그곳에서 산다고 여겼다고 전해집니다. 그래서 이어도는 슬픔과 그리움이 담긴 노래 속 섬이 되었습니다.",
    keywords: ["바다", "그리움", "노래"],
    publicTitle: "이어도(전설의 이어도 상상도)",
    image: {
      src: "/myth/stories/ieodo.jpg",
      alt: "바닷가 바위에서 물로 들어가는 옛 제주 해녀들의 흑백 사진",
      credit: "평범사(Heibonsha), 저작권 보호 기간 만료",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Ama_divers(Jeju-do).JPG`,
    },
  },
  {
    id: "sanbangsan",
    title: "하늘로 던져진 봉우리, 산방산",
    kind: "전설",
    hero: "옥황상제와 사냥꾼",
    place: "산방산",
    region: "서귀포시",
    summary: "한라산 꼭대기를 뽑아 던졌다는 산",
    story:
      "한라산에서 사냥하던 사람이 실수로 활 끝으로 옥황상제를 건드리자, 화가 난 옥황상제가 한라산 꼭대기를 뽑아 던졌다고 전해집니다. 그 봉우리가 떨어진 곳이 산방산이고, 뽑힌 자리가 백록담이 되었다고 합니다.",
    keywords: ["한라산", "옥황상제", "봉우리"],
    publicTitle: "산방산전설",
    image: {
      src: "/myth/stories/sanbangsan.jpg",
      alt: "마을과 돌담 너머로 우뚝 솟은 산방산 바위 절벽",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Sanbangsan_Mountain_01.jpg`,
    },
  },
  {
    id: "sanbangdeok",
    title: "산방굴의 눈물, 산방덕이",
    kind: "전설",
    hero: "산방덕이",
    place: "산방굴사",
    region: "서귀포시",
    summary: "사람 세상의 슬픔에 바위가 된 여신",
    story:
      "산방산 바위에서 태어난 산방덕이는 사람과 혼인했지만, 그 아름다움을 탐낸 관리 때문에 남편을 잃었다고 전해집니다. 인간 세상을 슬퍼한 산방덕이는 산방굴로 돌아가 바위가 되었고, 굴 천장에서 떨어지는 물이 그 눈물이라고 합니다.",
    keywords: ["눈물", "굴", "여신"],
    publicTitle: "산방덕이",
    image: {
      src: "/myth/stories/sanbangdeok.jpg",
      alt: "산방산 기슭에서 바다로 내려가는 붉은 난간 계단길",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Sanbangsan_Mountain_02.jpg`,
    },
  },
  {
    id: "yongmeori",
    title: "용머리와 고종달",
    kind: "전설",
    hero: "고종달(호종단)",
    place: "용머리해안",
    region: "서귀포시",
    summary: "제주의 기운을 끊으려 용의 등을 내리쳤다는 이야기",
    story:
      "제주에서 큰 인물이 날까 걱정한 중국 황제가 고종달을 보내 섬의 혈을 끊게 했다고 전해집니다. 고종달이 바다로 뻗은 용머리의 꼬리와 등을 칼로 내리치자 피가 흘렀다고 하며, 그 자국이 지금의 해안 바위라고 합니다.",
    keywords: ["용", "풍수", "해안"],
    publicTitle: "용머리와 고종달",
    image: {
      src: "/myth/stories/yongmeori.jpg",
      alt: "산방산에서 내려다본, 바다로 뻗은 용머리해안",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: `${COMMONS}Yongmeori_Coast.jpg`,
    },
  },
  {
    id: "yongduam",
    title: "하늘로 오르지 못한 용두암",
    kind: "전설",
    hero: "용",
    place: "용두암",
    region: "제주시",
    summary: "승천하려다 바위로 굳은 용의 머리",
    story:
      "한라산 신령의 옥구슬을 훔쳐 하늘로 오르려던 용이 신령의 활에 맞아 바닷가에 떨어졌다고 전해집니다. 몸은 바다에 잠기고 하늘을 향한 머리만 바위로 굳어 용두암이 되었다고 합니다.",
    keywords: ["용", "승천", "바위"],
    publicTitle: "용두암 전설",
    image: {
      src: "/myth/stories/yongduam.jpg",
      alt: "바닷가에 머리를 치켜든 모양의 용두암",
      credit: "Jeong seolah",
      license: "CC0",
      sourceUrl: `${COMMONS}Yongduam_in_jeju.jpg`,
    },
  },
  {
    id: "baengnokdam",
    title: "흰 사슴이 마시는 물, 백록담",
    kind: "전설",
    hero: "신선과 흰 사슴",
    place: "한라산 백록담",
    region: "서귀포시",
    summary: "신선들이 흰 사슴을 타고 와 물을 먹였다는 못",
    story:
      "한라산 꼭대기 못에는 신선들이 흰 사슴을 타고 내려와 물을 먹이며 놀았다고 전해집니다. 그래서 흰 사슴(백록)의 못, 백록담이라는 이름이 붙었다고 합니다.",
    keywords: ["신선", "사슴", "한라산"],
    publicTitle: "백록이 먹는 물, 백록담",
    image: {
      src: "/myth/stories/baengnokdam.jpg",
      alt: "초록 분화구 바닥에 물이 고인 한라산 백록담",
      credit: "AndiW",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Hallasan_2.jpg`,
    },
  },
  {
    id: "ahunahopgol",
    title: "하나가 모자란 아흔아홉골",
    kind: "전설",
    hero: "한라산의 골짜기",
    place: "한라산 아흔아홉골",
    region: "제주시",
    summary: "골짜기가 백 개였다면 큰 인물이 났을 것이라는 이야기",
    story:
      "한라산 북쪽에는 골짜기가 아흔아홉 개 모여 있다고 전해집니다. 골짜기가 하나만 더 있어 백 개를 채웠다면 제주에서 왕이나 큰 짐승이 났을 텐데, 하나가 모자라 그러지 못했다고 합니다.",
    keywords: ["골짜기", "한라산", "숫자"],
    publicTitle: "아흔아홉골",
    image: {
      src: "/myth/stories/ahunahopgol.jpg",
      alt: "한라산을 가운데에 그린 1702년 탐라순력도의 제주 지도 「한라장촉」",
      credit: "탐라순력도(1702), 작가 미상",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Hallajangchok.jpg`,
    },
  },
  {
    id: "jeongbang",
    title: "정방폭포와 서불과차",
    kind: "전설",
    hero: "서복(서불)",
    place: "정방폭포",
    region: "서귀포시",
    summary: "불로초를 찾던 서복이 지나갔다는 글을 남긴 폭포",
    story:
      "진시황의 명으로 불로초를 찾아 나선 서복이 제주에 들렀다가, 정방폭포 절벽에 '서불이 이곳을 지나갔다(서불과차)'는 글을 새겼다고 전해집니다. 서쪽으로 돌아갔다 하여 서귀포라는 이름이 생겼다는 이야기도 있습니다.",
    keywords: ["불로초", "진시황", "폭포"],
    publicTitle: "정방폭포와 서불과차",
    image: {
      src: "/myth/stories/jeongbang.jpg",
      alt: "바다로 곧장 떨어지는 정방폭포",
      credit: "Abasaa",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Jeongbang_Waterfall_01.JPG`,
    },
  },
  {
    id: "cheonjeyeon",
    title: "선녀가 내려오는 천제연",
    kind: "전설",
    hero: "옥황상제의 선녀",
    place: "천제연폭포",
    region: "서귀포시",
    summary: "밤마다 선녀들이 내려와 목욕했다는 하늘 못",
    story:
      "옥황상제를 모시는 선녀들이 밤이면 몰래 내려와 맑은 못에서 목욕하고 놀다 올라갔다고 전해집니다. 그래서 하느님(천제)의 못, 천제연이라고 부른다고 합니다.",
    keywords: ["선녀", "옥황상제", "폭포"],
    publicTitle: "천제연폭포전설",
    image: {
      src: "/myth/stories/cheonjeyeon.jpg",
      alt: "숲속 바위 절벽 아래로 떨어지는 천제연폭포",
      credit: "Abasaa",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Cheonjeyeon_Waterfall_02.JPG`,
    },
  },
  {
    id: "cheonjiyeon",
    title: "여의주를 문 천지연의 용",
    kind: "전설",
    hero: "용",
    place: "천지연폭포",
    region: "서귀포시",
    summary: "폭포 아래 깊은 못에 살던 용 이야기",
    story:
      "하늘과 땅이 만나 이룬 못이라는 천지연에는 오래전 용이 살았다고 전해집니다. 용이 여의주를 물고 하늘로 올라갔다는 이야기와 함께, 가물 때 이곳에서 비를 빌었다고 합니다.",
    keywords: ["용", "여의주", "폭포"],
    publicTitle: "천지연폭포전설",
    image: {
      src: "/myth/stories/cheonjiyeon.jpg",
      alt: "숲으로 둘러싸인 천지연폭포와 그 아래 못",
      credit: "Abasaa",
      license: "퍼블릭 도메인",
      sourceUrl: `${COMMONS}Cheonjiyeon_Waterfall.JPG`,
    },
  },
  {
    id: "yeonbukjeong",
    title: "북쪽을 그리는 연북정",
    kind: "전설",
    hero: "유배 온 선비들",
    place: "조천 연북정",
    region: "제주시",
    summary: "임금의 소식을 기다리며 북쪽을 바라보던 정자",
    story:
      "육지에서 제주로 귀양 온 사람들이 조천 포구의 정자에 올라 북쪽 한양 임금의 소식을 기다렸다고 전해집니다. 북쪽(임금)을 그리워한다는 뜻에서 연북정이라는 이름이 붙었다고 합니다.",
    keywords: ["유배", "그리움", "포구"],
    publicTitle: "연북정전설",
    image: {
      src: "/myth/stories/yeonbukjeong.jpg",
      alt: "현무암 돌담에 둘러싸인 붉은 기둥의 정자 연북정",
      credit: "Nt",
      license: "CC0",
      sourceUrl: `${COMMONS}Yeonbukjeong_1.jpg`,
    },
  },
  {
    id: "dolhareubang",
    title: "마을을 지키는 돌하르방",
    kind: "민속신앙",
    hero: "돌하르방",
    place: null,
    region: null,
    summary: "성문 앞에서 나쁜 기운을 막아 주던 돌 할아버지",
    story:
      "돌하르방은 옛 제주 성문 앞에 서서 나쁜 기운이 들어오지 못하게 막아 주는 수호신 역할을 했다고 전해집니다. 우석목·벅수머리 같은 다른 이름으로도 불렸다고 합니다.",
    keywords: ["수호신", "성문", "돌"],
    publicTitle: null,
    image: {
      src: "/myth/stories/dolhareubang.jpg",
      alt: "박물관 건물 앞에 나란히 선 돌하르방 셋",
      credit: "lumoplank",
      license: "CC0",
      sourceUrl: `${COMMONS}Oreums_of_Jeju_-_JejuOreums2532.jpg`,
    },
  },
];

export const MYTH_KINDS: MythKind[] = ["본풀이", "전설", "민속신앙"];

/** 종류(본풀이·전설·민속신앙)로 거릅니다. "전체"면 모두 돌려줍니다. */
export function storiesByKind(stories: MythStory[], kind: MythKind | "전체"): MythStory[] {
  return kind === "전체" ? stories : stories.filter((s) => s.kind === kind);
}

/** 제목·주인공·장소·낱말에 검색어가 들어 있는 이야기만 남깁니다(띄어쓰기·대소문자 무시). */
export function searchStories(stories: MythStory[], query: string): MythStory[] {
  const q = query.replace(/\s+/g, "").toLowerCase();
  if (!q) return stories;
  return stories.filter((s) =>
    [s.title, s.hero, s.place ?? "", ...s.keywords].some((t) => t.replace(/\s+/g, "").toLowerCase().includes(q)),
  );
}

/** id 로 이야기 하나를 찾습니다. 없으면 undefined. */
export function findStory(stories: MythStory[], id: string): MythStory | undefined {
  return stories.find((s) => s.id === id);
}
