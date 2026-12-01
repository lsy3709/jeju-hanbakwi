import { describe, expect, it } from "vitest";
import { MYTH_REGIONS, parseRegion, regionOf, storiesByRegion } from "./myth-regions";

const s = (place: string | null, region: "제주시" | "서귀포시" | null = null) => ({ place, region });

describe("regionOf", () => {
  it("표에 있는 장소는 그 지역", () => {
    expect(regionOf(s("성산일출봉", "서귀포시"))).toBe("성산");
    expect(regionOf(s("천제연폭포", "서귀포시"))).toBe("중문");
    expect(regionOf(s("제주돌문화공원", "제주시"))).toBe("조천·구좌");
  });
  it("장소가 없는 이야기는 섬 전체", () => expect(regionOf(s(null))).toBe("섬 전체"));
  it("표에 없는 새 장소는 서버가 준 시 이름으로", () => {
    expect(regionOf(s("새 장소", "서귀포시"))).toBe("서귀포시내");
    expect(regionOf(s("새 장소", "제주시"))).toBe("제주시내");
    expect(regionOf(s("새 장소", null))).toBe("섬 전체");
  });
  it("나오는 지역은 모두 칩 목록에 있다", () => {
    for (const place of ["삼성혈", "우도", "산방산", null]) expect(MYTH_REGIONS).toContain(regionOf(s(place)));
  });
});

describe("parseRegion", () => {
  it("아는 지역은 그대로", () => expect(parseRegion("우도")).toBe("우도"));
  it("없거나 모르는 값은 null(전체)", () => {
    expect(parseRegion(null)).toBeNull();
    expect(parseRegion("부산")).toBeNull();
  });
});

describe("storiesByRegion", () => {
  const list = [s("우도", "제주시"), s("산방산", "서귀포시"), s("용머리해안", "서귀포시")];
  it("지역에 드는 것만 남긴다", () => expect(storiesByRegion(list, "산방산·안덕")).toHaveLength(2));
  it("null 이면 모두", () => expect(storiesByRegion(list, null)).toHaveLength(3));
});
