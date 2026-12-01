// 신화 여행 화면(/myth)의 문구를 언어별로 모았습니다. lib/i18n.ts 의 getMessages(lang).mythPage 로 꺼내 씁니다.
// 한국어는 lib/myth-packages.ts 의 MYTH_COPY · MYTH_STEPS 를 그대로 가져와서, 한국어 문구를 고칠 곳은 그 파일 하나로 남겼습니다.
// 이야기·패키지·신의 이름과 줄거리는 서버 데이터라 아직 한국어 그대로입니다(번역하려면 서버부터 바꿔야 함).
import { MYTH_COPY, MYTH_STEPS, formatWon, periodLabel } from "./myth-packages";

export type MythPageCopy = {
  badge: string;
  /** 첫 화면 제목. 스크롤하면 한 줄씩 나타나고, 마무리에서 같은 문장을 다시 말합니다. */
  heroLines: string[];
  heroBody: string;
  heroCta: string;
  heroPhoto: string;
  packagesTitle: string;
  statement: string;
  godsTitle: string;
  godsBody: string;
  storiesTitle: string;
  storiesBody: string;
  storiesNotice: string;
  placesTitle: string;
  placesBody: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  seasonLabel: string;
  darkTitle: string;
  darkBody: string;
  seasonCta: string;
  seasonPhoto: string;
  closingCta: string;
  notice: string;
  loading: string;
  empty: string;
  storiesEmpty: string;
  /** 이야기 종류(서버 값: 전체·본풀이·전설·민속신앙)의 보이는 이름. 한국어는 비워 두면 원래 이름 */
  kinds: Record<string, string>;
  priceNote: string;
  tripCta: string;
  storyOpen: string;
  photo: string;
  photoOriginal: string;
  place: string;
  footerTrips: string;
  footerBrowse: string;
  /** 왼쪽 진행 표시 이름(구역 id → 이름) */
  sections: Record<string, string>;
  period: (nights: number) => string;
  stops: (n: number) => string;
  day: (n: number) => string;
  price: (won: number) => string;
};

/** 한국어가 아닌 언어의 가격: ₩389,000 */
const wonSymbol = (won: number) => `₩${Math.round(won).toLocaleString("en-US")}`;

const ko: MythPageCopy = {
  ...MYTH_COPY,
  heroPhoto: "한라산과 오름 능선",
  steps: MYTH_STEPS,
  seasonLabel: "음력 2월 한정",
  seasonCta: "패키지 일정 보기",
  seasonPhoto: "칠머리당 영등굿",
  loading: "신화 여행을 불러오는 중이에요...",
  empty: "아직 준비된 신화 여행이 없어요.",
  storiesEmpty: "이 종류의 이야기가 아직 없어요.",
  kinds: {},
  priceNote: "1인 · 예시 가격",
  tripCta: "이 여행 알아보기",
  storyOpen: "이야기 펼치기",
  photo: "사진",
  photoOriginal: "원본",
  place: "장소",
  footerTrips: "신화 여행",
  footerBrowse: "둘러보기",
  sections: {
    intro: "처음",
    packages: "패키지",
    statement: "걸어서 만나는 신화",
    gods: "제주의 신들",
    stories: "스무 가지 이야기",
    places: "신화가 깃든 자리",
    steps: "여행 흐름",
    season: "음력 2월 한정",
    closing: "마무리",
  },
  period: periodLabel,
  stops: (n) => `장소 ${n}곳`,
  day: (n) => `${n}일차`,
  price: formatWon,
};

const en: MythPageCopy = {
  badge: "Sample page for a class",
  heroLines: ["An island of 18,000 gods,", "walk Jeju", "through its myths"],
  heroBody:
    "From the giant goddess who shaped the island to the sea goddess who brings the wind.\nChoose a trip to the places where the stories began.",
  heroCta: "See myth trips",
  heroPhoto: "Hallasan and oreum ridges",
  packagesTitle: "Which myth would you\nlike to step into?",
  statement: "Stories of 18,000 gods,\nnow met on foot",
  godsTitle: "Gods who guard Jeju",
  godsBody: "Every village in Jeju has its shrine, and bonpuri songs tell each god's story.",
  storiesTitle: "Twenty stories\nhanded down in Jeju",
  storiesBody:
    "From bonpuri, the songs of the gods, to legends of rocks and waterfalls. Open a card to read the story.",
  storiesNotice:
    "Titles come from Jeju Province's public 'Jeju Myth Information' data; the summaries are short versions written for class. Photos are CC0 / public domain images from Wikimedia Commons.",
  placesTitle: "Places where myths live",
  placesBody: "These are the stops on the trips. Walk the very places where the stories began.",
  stepsTitle: "How the trip flows",
  steps: [
    { title: "Pick a myth", body: "Choose the story that speaks to you." },
    { title: "Hear the story", body: "Before you leave, read a short version of that god's bonpuri." },
    { title: "Walk the place", body: "Slowly walk one or two of the places where the story began each day." },
  ],
  seasonLabel: "Lunar February only",
  darkTitle: "In lunar February,\nwelcome Yeongdeung Halmang",
  darkBody:
    "For the fortnight the wind goddess stays, seaside villages hold rites and pray for a good year.\nThis trip runs only in that season.",
  seasonCta: "See trip schedules",
  seasonPhoto: "Chilmeoridang Yeongdeung rite",
  closingCta: "Choose again from the start",
  notice: "This page is a class example. Products, prices and itineraries are not actually for sale.",
  loading: "Loading myth trips...",
  empty: "No myth trips are ready yet.",
  storiesEmpty: "No stories of this kind yet.",
  kinds: { 전체: "All", 본풀이: "Bonpuri", 전설: "Legends", 민속신앙: "Folk beliefs" },
  priceNote: "per person · sample price",
  tripCta: "Learn about this trip",
  storyOpen: "Read the story",
  photo: "Photo",
  photoOriginal: "original",
  place: "Place",
  footerTrips: "Myth trips",
  footerBrowse: "Browse",
  sections: {
    intro: "Start",
    packages: "Packages",
    statement: "Myths on foot",
    gods: "Gods of Jeju",
    stories: "Twenty stories",
    places: "Places of myth",
    steps: "Trip flow",
    season: "Lunar February",
    closing: "Closing",
  },
  period: (n) => (n <= 0 ? "Day trip" : `${n + 1} days, ${n} ${n === 1 ? "night" : "nights"}`),
  stops: (n) => `${n} places`,
  day: (n) => `Day ${n}`,
  price: wonSymbol,
};

const ja: MythPageCopy = {
  badge: "授業用サンプル画面",
  heroLines: ["一万八千の神が住む島、", "神話をたどって", "歩く済州"],
  heroBody: "島をつくった巨人の女神から、風を連れてくる海の女神まで。\n物語が始まった場所を訪ねる旅を選んでみてください。",
  heroCta: "神話の旅を見る",
  heroPhoto: "漢拏山とオルムの稜線",
  packagesTitle: "どの神話の中へ\n入ってみましょうか？",
  statement: "一万八千の神の物語、\n今度は歩いて出会います",
  godsTitle: "済州を守る神々",
  godsBody: "済州には村ごとに神堂があり、神の由来を歌う「ポンプリ」が伝わっています。",
  storiesTitle: "済州に伝わる\n二十の物語",
  storiesBody: "神の由来を歌うポンプリから、岩や滝にまつわる伝説まで。カードを開いて物語を読んでみてください。",
  storiesNotice:
    "タイトルは済州特別自治道の公共データ「済州神話情報」から選び、あらすじは授業用に短くまとめたものです。写真はウィキメディア・コモンズのCC0・パブリックドメインの写真です。",
  placesTitle: "神話が宿る場所",
  placesBody: "パッケージで立ち寄る場所です。物語が始まった場所を実際に歩きます。",
  stepsTitle: "旅はこう進みます",
  steps: [
    { title: "神話を選ぶ", body: "心ひかれる物語をひとつ選びます。" },
    { title: "物語を聞く", body: "出発前に、その神のポンプリを短く読んでおきます。" },
    { title: "その場所を歩く", body: "物語が始まった場所を、一日に一、二か所ずつゆっくり歩きます。" },
  ],
  seasonLabel: "旧暦2月限定",
  darkTitle: "旧暦2月、\n燃燈ハルマンを迎えに",
  darkBody: "風の女神がとどまる半月のあいだ、海辺の村はクッ（祭儀）とともに一年の豊かさを祈ります。\nこの時期だけの旅です。",
  seasonCta: "パッケージの日程を見る",
  seasonPhoto: "七頭堂の燃燈クッ",
  closingCta: "最初から選び直す",
  notice: "この画面は授業用の例です。商品・価格・日程は実際には販売していません。",
  loading: "神話の旅を読み込み中...",
  empty: "まだ用意された神話の旅がありません。",
  storiesEmpty: "この種類の物語はまだありません。",
  kinds: { 전체: "すべて", 본풀이: "ポンプリ", 전설: "伝説", 민속신앙: "民間信仰" },
  priceNote: "1名 · 参考価格",
  tripCta: "この旅を詳しく見る",
  storyOpen: "物語を開く",
  photo: "写真",
  photoOriginal: "元の画像",
  place: "場所",
  footerTrips: "神話の旅",
  footerBrowse: "見て回る",
  sections: {
    intro: "はじめ",
    packages: "パッケージ",
    statement: "歩いて出会う神話",
    gods: "済州の神々",
    stories: "二十の物語",
    places: "神話が宿る場所",
    steps: "旅の流れ",
    season: "旧暦2月限定",
    closing: "おわりに",
  },
  period: (n) => (n <= 0 ? "日帰り" : `${n}泊${n + 1}日`),
  stops: (n) => `${n}か所`,
  day: (n) => `${n}日目`,
  price: wonSymbol,
};

const zh: MythPageCopy = {
  badge: "课程示例页面",
  heroLines: ["一万八千神灵居住的岛屿，", "循着神话", "漫步济州"],
  heroBody: "从塑造岛屿的巨人女神，到带来海风的大海女神。\n选择一段前往故事起源之地的旅程吧。",
  heroCta: "查看神话之旅",
  heroPhoto: "汉拿山与火山丘的山脊",
  packagesTitle: "想走进\n哪一个神话？",
  statement: "一万八千神灵的故事，\n如今用脚步去相遇",
  godsTitle: "守护济州的神灵",
  godsBody: "济州每个村庄都有神堂，并流传着吟唱神灵来历的“本解”巫歌。",
  storiesTitle: "济州流传的\n二十个故事",
  storiesBody: "从吟唱神灵来历的本解巫歌，到与岩石和瀑布有关的传说。翻开卡片读读故事吧。",
  storiesNotice:
    "标题选自济州特别自治道公共数据“济州神话信息”，故事梗概为课程用途简写。照片为维基共享资源中的 CC0 / 公有领域图片。",
  placesTitle: "神话栖息之地",
  placesBody: "这些是行程中会去的地方。亲自走一走故事开始的地方。",
  stepsTitle: "旅程是这样进行的",
  steps: [
    { title: "选择神话", body: "挑选一个打动你的故事。" },
    { title: "聆听故事", body: "出发前，简单读一读那位神灵的本解巫歌。" },
    { title: "走访故地", body: "每天慢慢走访一两处故事开始的地方。" },
  ],
  seasonLabel: "仅限农历二月",
  darkTitle: "农历二月，\n迎接燃灯奶奶",
  darkBody: "风之女神停留的半个月里，海边村庄会举行巫祭，祈求一年丰收。\n这是只在这个时节出发的旅程。",
  seasonCta: "查看行程安排",
  seasonPhoto: "七头堂燃灯祭",
  closingCta: "从头重新挑选",
  notice: "本页面为课程示例。商品、价格和行程并未实际销售。",
  loading: "正在加载神话之旅...",
  empty: "还没有准备好的神话之旅。",
  storiesEmpty: "暂时还没有这一类的故事。",
  kinds: { 전체: "全部", 본풀이: "本解巫歌", 전설: "传说", 민속신앙: "民间信仰" },
  priceNote: "每人 · 示例价格",
  tripCta: "了解这段旅程",
  storyOpen: "展开故事",
  photo: "照片",
  photoOriginal: "原图",
  place: "地点",
  footerTrips: "神话之旅",
  footerBrowse: "浏览",
  sections: {
    intro: "开始",
    packages: "行程",
    statement: "步行遇见神话",
    gods: "济州的神灵",
    stories: "二十个故事",
    places: "神话之地",
    steps: "旅程流程",
    season: "农历二月限定",
    closing: "结尾",
  },
  period: (n) => (n <= 0 ? "一日游" : `${n + 1}天${n}晚`),
  stops: (n) => `${n}个地点`,
  day: (n) => `第${n}天`,
  price: wonSymbol,
};

const es: MythPageCopy = {
  badge: "Página de ejemplo para una clase",
  heroLines: ["Una isla de 18.000 dioses,", "recorre Jeju", "siguiendo sus mitos"],
  heroBody:
    "Desde la diosa gigante que formó la isla hasta la diosa del mar que trae el viento.\nElige un viaje a los lugares donde nacieron las historias.",
  heroCta: "Ver viajes míticos",
  heroPhoto: "Hallasan y las crestas de los oreum",
  packagesTitle: "¿En qué mito\nquieres entrar?",
  statement: "Las historias de 18.000 dioses,\nahora a pie",
  godsTitle: "Dioses que protegen Jeju",
  godsBody: "Cada pueblo de Jeju tiene su santuario, y los cantos bonpuri narran la historia de cada dios.",
  storiesTitle: "Veinte historias\nque se cuentan en Jeju",
  storiesBody:
    "Desde los bonpuri, cantos sobre los dioses, hasta leyendas de rocas y cascadas. Abre una tarjeta para leer la historia.",
  storiesNotice:
    "Los títulos provienen de los datos públicos 'Información de mitos de Jeju' de la provincia; los resúmenes son versiones breves para la clase. Las fotos son imágenes CC0 / dominio público de Wikimedia Commons.",
  placesTitle: "Lugares donde viven los mitos",
  placesBody: "Son las paradas de los viajes. Camina por los lugares donde nacieron las historias.",
  stepsTitle: "Así fluye el viaje",
  steps: [
    { title: "Elige un mito", body: "Escoge la historia que más te atraiga." },
    { title: "Escucha la historia", body: "Antes de salir, lee una versión breve del bonpuri de ese dios." },
    { title: "Camina el lugar", body: "Recorre con calma uno o dos lugares donde nació la historia cada día." },
  ],
  seasonLabel: "Solo en febrero lunar",
  darkTitle: "En febrero lunar,\nrecibe a Yeongdeung Halmang",
  darkBody:
    "Durante la quincena que se queda la diosa del viento, los pueblos costeros celebran ritos y piden un buen año.\nEste viaje solo sale en esa época.",
  seasonCta: "Ver itinerarios",
  seasonPhoto: "Rito Yeongdeung de Chilmeoridang",
  closingCta: "Elegir de nuevo desde el principio",
  notice: "Esta página es un ejemplo para una clase. Los productos, precios e itinerarios no están a la venta.",
  loading: "Cargando viajes míticos...",
  empty: "Aún no hay viajes míticos disponibles.",
  storiesEmpty: "Aún no hay historias de este tipo.",
  kinds: { 전체: "Todo", 본풀이: "Bonpuri", 전설: "Leyendas", 민속신앙: "Creencias populares" },
  priceNote: "por persona · precio de ejemplo",
  tripCta: "Ver este viaje",
  storyOpen: "Leer la historia",
  photo: "Foto",
  photoOriginal: "original",
  place: "Lugar",
  footerTrips: "Viajes míticos",
  footerBrowse: "Explorar",
  sections: {
    intro: "Inicio",
    packages: "Paquetes",
    statement: "Mitos a pie",
    gods: "Dioses de Jeju",
    stories: "Veinte historias",
    places: "Lugares míticos",
    steps: "Recorrido",
    season: "Febrero lunar",
    closing: "Cierre",
  },
  period: (n) => (n <= 0 ? "Excursión de un día" : `${n + 1} días, ${n} ${n === 1 ? "noche" : "noches"}`),
  stops: (n) => `${n} lugares`,
  day: (n) => `Día ${n}`,
  price: wonSymbol,
};

export const MYTH_PAGE = { ko, en, ja, zh, es };

/** 이야기 종류의 보이는 이름. 번역이 없으면(한국어 포함) 원래 이름 */
export function kindLabel(copy: MythPageCopy, kind: string): string {
  return copy.kinds[kind] ?? kind;
}
