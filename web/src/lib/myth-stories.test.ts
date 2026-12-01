import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MYTH_KINDS, MYTH_STORIES, findStory, searchStories, storiesByKind } from "./myth-stories";

describe("MYTH_STORIES 데이터", () => {
  it("약 20개이고 id 가 겹치지 않는다", () => {
    expect(MYTH_STORIES).toHaveLength(20);
    expect(new Set(MYTH_STORIES.map((s) => s.id)).size).toBe(20);
  });

  it("모든 사진 파일이 public 폴더에 있고, 저작권 걱정 없는 라이선스다", () => {
    for (const s of MYTH_STORIES) {
      // 화면 주소 /myth/stories/x.jpg → 파일 web/public/myth/stories/x.jpg
      expect(existsSync(join(process.cwd(), "public", s.image.src)), s.image.src).toBe(true);
      expect(["CC0", "퍼블릭 도메인"]).toContain(s.image.license);
      expect(s.image.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(s.image.alt.length).toBeGreaterThan(0);
    }
  });

  it("종류는 정해진 셋 중 하나이고, 장소가 없으면 지역도 없다", () => {
    for (const s of MYTH_STORIES) {
      expect(MYTH_KINDS).toContain(s.kind);
      if (s.place === null) expect(s.region).toBeNull();
    }
  });
});

describe("storiesByKind", () => {
  it("전체면 모두, 종류를 고르면 그 종류만 돌려준다", () => {
    expect(storiesByKind(MYTH_STORIES, "전체")).toHaveLength(20);
    const bon = storiesByKind(MYTH_STORIES, "본풀이");
    expect(bon.length).toBeGreaterThan(0);
    expect(bon.every((s) => s.kind === "본풀이")).toBe(true);
  });
});

describe("searchStories", () => {
  it("띄어쓰기와 상관없이 제목·주인공·장소·낱말로 찾는다", () => {
    expect(searchStories(MYTH_STORIES, "설문대 할망").map((s) => s.id)).toEqual([
      "seolmundae",
      "obaek-janggun",
      "deunggyeongdol",
    ]);
    expect(searchStories(MYTH_STORIES, "해녀").map((s) => s.id)).toEqual(["yeongdeung", "yowang", "ieodo"]);
  });
  it("빈 검색어면 모두, 없는 말이면 빈 목록", () => {
    expect(searchStories(MYTH_STORIES, "  ")).toHaveLength(20);
    expect(searchStories(MYTH_STORIES, "없는이야기")).toEqual([]);
  });
});

describe("findStory", () => {
  it("id 로 찾고, 없으면 undefined", () => {
    expect(findStory(MYTH_STORIES, "yongduam")?.place).toBe("용두암");
    expect(findStory(MYTH_STORIES, "nope")).toBeUndefined();
  });
});
