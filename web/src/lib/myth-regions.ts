// 탐색 화면의 지역 카테고리. 신화 이야기가 깃든 장소를 제주의 지역 이름으로 묶습니다.
//
// 서버는 이야기마다 시 단위(제주시·서귀포시)만 알려 줘서, 화면에서 고르기에는 너무 넓습니다.
// 그래서 장소 이름 → 지역 표(PLACE_REGION)로 한 번 더 나눕니다. 표에 없는 새 장소는
// 서버가 준 시 이름(제주시내·서귀포시내)으로, 특정 장소가 없는 이야기는 "섬 전체"로 갑니다.
// 새 이야기가 엉뚱한 지역에 들어가면 규칙을 복잡하게 만들지 말고 표에 한 줄 더하세요.
import type { MythStory } from "./myth-stories";

/** 칩에 보여 줄 순서: 제주시내에서 시작해 섬을 시계 방향으로 한 바퀴, 마지막에 섬 전체 */
export const MYTH_REGIONS = [
  "제주시내",
  "조천·구좌",
  "우도",
  "성산",
  "한라산",
  "서귀포시내",
  "중문",
  "산방산·안덕",
  "섬 전체",
] as const;

export type MythRegion = (typeof MYTH_REGIONS)[number];

const PLACE_REGION: Record<string, MythRegion> = {
  삼성혈: "제주시내",
  용두암: "제주시내",
  제주돌문화공원: "조천·구좌", // 조천읍 교래리
  "조천 연북정": "조천·구좌",
  우도: "우도",
  성산일출봉: "성산",
  "한라산 영실기암": "한라산",
  "한라산 백록담": "한라산",
  "한라산 아흔아홉골": "한라산",
  정방폭포: "서귀포시내",
  천지연폭포: "서귀포시내",
  천제연폭포: "중문",
  산방산: "산방산·안덕",
  산방굴사: "산방산·안덕",
  용머리해안: "산방산·안덕",
};

/** 이야기 하나가 어느 지역 카테고리에 드는지 */
export function regionOf(story: Pick<MythStory, "place" | "region">): MythRegion {
  if (!story.place) return "섬 전체";
  const known = PLACE_REGION[story.place];
  if (known) return known;
  if (story.region === "서귀포시") return "서귀포시내";
  if (story.region === "제주시") return "제주시내";
  return "섬 전체";
}

/** 주소의 ?region= 값이 아는 지역이면 그 지역, 아니면(없음·오타) null = 전체 */
export function parseRegion(value: string | null | undefined): MythRegion | null {
  return MYTH_REGIONS.find((r) => r === value) ?? null;
}

/** 지역으로 거릅니다. region 이 null 이면 모두 돌려줍니다. */
export function storiesByRegion<T extends Pick<MythStory, "place" | "region">>(stories: T[], region: MythRegion | null): T[] {
  return region ? stories.filter((s) => regionOf(s) === region) : stories;
}
