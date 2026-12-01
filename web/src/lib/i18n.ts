// 화면 문구를 언어별로 모았습니다. 머리말에서 언어를 고르면 이 표에서 문구를 꺼내 씁니다.
// 한국어 문구는 brand.ts 를 그대로 가져와서, 서비스 이름·문구를 고칠 곳이 한 군데로 남게 했습니다.
// 관광지 이름·소개, 신화 이야기처럼 서버에서 오는 내용은 아직 한국어만 있습니다(번역하려면 서버부터 바꿔야 함).
import { BRAND } from "./brand";

export const LANGS = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "中文" },
  { code: "es", label: "Español" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];

export const DEFAULT_LANG: Lang = "ko";

export type Messages = {
  brandName: string;
  description: string;
  greeting: string;
  nav: { home: string; explore: string };
  menuOpen: string;
  menuClose: string;
  language: string;
  searchPlaceholder: string;
  searchLabel: string;
  searchButton: string;
  themesTitle: string;
  recommendedTitle: string;
  exploreTitle: string;
  totalCount: (n: number) => string;
  noResultTitle: string;
  noResultHint: string;
  notFoundTitle: string;
  notFoundHint: string;
  indoor: string;
  outdoor: string;
  loading: string;
  retry: string;
  /** 테마 값(한국어, 주소에 쓰임)은 그대로 두고 보이는 이름만 바꿉니다. */
  themes: Record<string, string>;
};

const ko: Messages = {
  brandName: BRAND.name,
  description: BRAND.description,
  greeting: BRAND.greeting,
  nav: { home: "홈", explore: "탐색" },
  menuOpen: "메뉴 열기",
  menuClose: "메뉴 닫기",
  language: "언어",
  searchPlaceholder: "관광지 이름이나 키워드를 검색해 보세요",
  searchLabel: "관광지 검색",
  searchButton: "검색",
  themesTitle: "테마로 찾기",
  recommendedTitle: "지금 가기 좋은 곳",
  exploreTitle: "탐색",
  totalCount: (n) => `총 ${n}곳`,
  noResultTitle: "조건에 맞는 장소가 없어요",
  noResultHint: "검색어나 테마를 바꿔 보세요.",
  notFoundTitle: "이 장소를 찾을 수 없어요",
  notFoundHint: "주소가 틀렸거나 사라진 장소일 수 있어요.",
  indoor: "실내",
  outdoor: "실외",
  loading: "불러오는 중이에요...",
  retry: "다시 시도",
  themes: {},
};

const en: Messages = {
  brandName: "Jeju Island Folktales",
  description: "Find places in Jeju that match your taste.",
  greeting: "Where shall we go around Jeju?",
  nav: { home: "Home", explore: "Explore" },
  menuOpen: "Open menu",
  menuClose: "Close menu",
  language: "Language",
  searchPlaceholder: "Search by place name or keyword",
  searchLabel: "Search places",
  searchButton: "Search",
  themesTitle: "Browse by theme",
  recommendedTitle: "Good places to go now",
  exploreTitle: "Explore",
  totalCount: (n) => `${n} places`,
  noResultTitle: "No places match your search",
  noResultHint: "Try a different keyword or theme.",
  notFoundTitle: "We couldn't find this place",
  notFoundHint: "The address may be wrong, or the place may no longer exist.",
  indoor: "Indoor",
  outdoor: "Outdoor",
  loading: "Loading...",
  retry: "Try again",
  themes: {
    바다: "Sea", 오름: "Oreum", 숲: "Forest", 폭포: "Waterfall", 박물관: "Museum", 체험: "Activities",
    카페: "Cafe", 시장: "Market", 역사: "History", 아이와: "With kids", 사진: "Photo spots", 드라이브: "Drive",
  },
};

const ja: Messages = {
  brandName: "済州島の説話物語",
  description: "好みに合った済州の観光地を探せます。",
  greeting: "済州のどこを巡りましょうか？",
  nav: { home: "ホーム", explore: "探す" },
  menuOpen: "メニューを開く",
  menuClose: "メニューを閉じる",
  language: "言語",
  searchPlaceholder: "観光地名やキーワードで検索",
  searchLabel: "観光地を検索",
  searchButton: "検索",
  themesTitle: "テーマで探す",
  recommendedTitle: "今行きたい場所",
  exploreTitle: "探す",
  totalCount: (n) => `全${n}件`,
  noResultTitle: "条件に合う場所がありません",
  noResultHint: "キーワードやテーマを変えてみてください。",
  notFoundTitle: "この場所が見つかりません",
  notFoundHint: "アドレスが間違っているか、場所が削除された可能性があります。",
  indoor: "屋内",
  outdoor: "屋外",
  loading: "読み込み中...",
  retry: "再試行",
  themes: {
    바다: "海", 오름: "オルム", 숲: "森", 폭포: "滝", 박물관: "博物館", 체험: "体験",
    카페: "カフェ", 시장: "市場", 역사: "歴史", 아이와: "子どもと", 사진: "写真映え", 드라이브: "ドライブ",
  },
};

const zh: Messages = {
  brandName: "济州岛传说故事",
  description: "寻找符合你喜好的济州景点。",
  greeting: "想去济州哪里转一圈？",
  nav: { home: "首页", explore: "探索" },
  menuOpen: "打开菜单",
  menuClose: "关闭菜单",
  language: "语言",
  searchPlaceholder: "搜索景点名称或关键词",
  searchLabel: "搜索景点",
  searchButton: "搜索",
  themesTitle: "按主题查找",
  recommendedTitle: "现在适合去的地方",
  exploreTitle: "探索",
  totalCount: (n) => `共${n}处`,
  noResultTitle: "没有符合条件的地方",
  noResultHint: "请换个关键词或主题试试。",
  notFoundTitle: "找不到这个地方",
  notFoundHint: "地址可能有误，或该地点已不存在。",
  indoor: "室内",
  outdoor: "室外",
  loading: "加载中...",
  retry: "重试",
  themes: {
    바다: "大海", 오름: "火山丘", 숲: "森林", 폭포: "瀑布", 박물관: "博物馆", 체험: "体验",
    카페: "咖啡馆", 시장: "市场", 역사: "历史", 아이와: "亲子", 사진: "拍照", 드라이브: "自驾",
  },
};

const es: Messages = {
  brandName: "Leyendas de la isla de Jeju",
  description: "Encuentra lugares de Jeju a tu gusto.",
  greeting: "¿Por dónde recorremos Jeju?",
  nav: { home: "Inicio", explore: "Explorar" },
  menuOpen: "Abrir menú",
  menuClose: "Cerrar menú",
  language: "Idioma",
  searchPlaceholder: "Busca por nombre o palabra clave",
  searchLabel: "Buscar lugares",
  searchButton: "Buscar",
  themesTitle: "Buscar por tema",
  recommendedTitle: "Lugares para visitar ahora",
  exploreTitle: "Explorar",
  totalCount: (n) => `${n} lugares`,
  noResultTitle: "No hay lugares que coincidan",
  noResultHint: "Prueba con otra palabra clave o tema.",
  notFoundTitle: "No encontramos este lugar",
  notFoundHint: "La dirección puede ser incorrecta o el lugar ya no existe.",
  indoor: "Interior",
  outdoor: "Exterior",
  loading: "Cargando...",
  retry: "Reintentar",
  themes: {
    바다: "Mar", 오름: "Oreum", 숲: "Bosque", 폭포: "Cascada", 박물관: "Museo", 체험: "Actividades",
    카페: "Cafetería", 시장: "Mercado", 역사: "Historia", 아이와: "Con niños", 사진: "Fotos", 드라이브: "Ruta en coche",
  },
};

const MESSAGES: Record<Lang, Messages> = { ko, en, ja, zh, es };

/** 저장된 글자가 지원하는 언어면 그 언어, 아니면(없음·오타·옛 값) 한국어 */
export function parseLang(value: string | null | undefined): Lang {
  return LANGS.some((l) => l.code === value) ? (value as Lang) : DEFAULT_LANG;
}

export function getMessages(lang: Lang): Messages {
  return MESSAGES[lang];
}

/** 테마의 보이는 이름. 번역이 없으면 원래 한국어 이름을 그대로 씁니다. */
export function themeLabel(lang: Lang, theme: string): string {
  return MESSAGES[lang].themes[theme] ?? theme;
}
