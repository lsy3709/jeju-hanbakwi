import { describe, expect, it } from "vitest";
import { MYTH_PACKAGES, countStops, formatWon, mythPlaces, periodLabel, type MythPackage } from "./myth-packages";

describe("mythPlaces", () => {
  it("모든 패키지의 장소를 처음 나온 순서대로 모은다", () => {
    const places = mythPlaces(MYTH_PACKAGES);
    expect(places[0]).toEqual({
      place: "제주돌문화공원",
      story: MYTH_PACKAGES[0].days[0].stops[0].story,
      myth: "설문대할망",
    });
    expect(places).toHaveLength(10);
  });
  it("같은 장소가 두 번 나오면 한 번만 넣는다", () => {
    const stop = { time: "오전", place: "삼성혈", story: "이야기" };
    const pkg: MythPackage = {
      id: "x",
      title: "t",
      myth: "m",
      nights: 1,
      price: 0,
      summary: "",
      days: [
        { day: 1, title: "", stops: [stop] },
        { day: 2, title: "", stops: [stop] },
      ],
    };
    expect(mythPlaces([pkg])).toHaveLength(1);
  });
});

describe("formatWon", () => {
  it("세 자리마다 쉼표를 넣고 원을 붙인다", () => {
    expect(formatWon(389000)).toBe("389,000원");
    expect(formatWon(0)).toBe("0원");
  });
});

describe("periodLabel", () => {
  it("박과 일을 함께 적는다", () => {
    expect(periodLabel(1)).toBe("1박 2일");
    expect(periodLabel(2)).toBe("2박 3일");
  });
  it("0박은 당일로 적는다", () => {
    expect(periodLabel(0)).toBe("당일");
  });
});

describe("MYTH_PACKAGES", () => {
  it("일정 일수가 박 수 + 1 과 같다", () => {
    for (const pkg of MYTH_PACKAGES) {
      expect(pkg.days).toHaveLength(pkg.nights + 1);
    }
  });
  it("id 가 겹치지 않는다(탭 선택에 씀)", () => {
    const ids = MYTH_PACKAGES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("들르는 장소 수를 센다", () => {
    expect(countStops(MYTH_PACKAGES[0])).toBe(4);
  });
});
