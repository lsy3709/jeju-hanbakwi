import { describe, expect, it } from "vitest";
import { currentSectionIndex } from "./scroll";

describe("currentSectionIndex", () => {
  it("기준선을 지나간 마지막 구역을 고른다", () => {
    expect(currentSectionIndex([-500, 100, 900], 400)).toBe(1);
  });
  it("모두 지나갔으면 마지막 구역", () => {
    expect(currentSectionIndex([-900, -500, -100], 400)).toBe(2);
  });
  it("아직 아무 구역도 닿지 않았으면 첫 구역", () => {
    expect(currentSectionIndex([500, 900], 400)).toBe(0);
  });
  it("기준선과 딱 맞으면 지나간 것으로 본다", () => {
    expect(currentSectionIndex([0, 400], 400)).toBe(1);
  });
  it("구역이 없으면 -1", () => {
    expect(currentSectionIndex([], 400)).toBe(-1);
  });
});
