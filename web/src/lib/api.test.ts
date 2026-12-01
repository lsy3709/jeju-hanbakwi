import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, fetchMythData, resolveApiBase, toMythPackage, toMythStory, type ApiMythStory } from "./api";

const RAW_STORY: ApiMythStory = {
  id: "seolmundae",
  title: "섬을 빚은 설문대할망",
  kind: "전설",
  hero: "설문대할망",
  place: "제주돌문화공원",
  region: "제주시",
  summary: "요약",
  story: "줄거리",
  keywords: ["창조"],
  public_title: "설문대할망",
  image_url: "/myth/stories/seolmundae.jpg",
  image_alt: "돌 그릇들",
  image_credit: "Bernard Gagnon",
  image_license: "CC0",
  image_source_url: "https://commons.wikimedia.org/wiki/File:x.jpg",
  area: "동부",
  sources: [{ title: "나무위키 「설문대할망」", url: "https://namu.wiki/w/x" }],
  caution: null,
};

describe("resolveApiBase", () => {
  it("설정이 없으면 localhost:8000, 끝의 / 는 뺀다", () => {
    expect(resolveApiBase(undefined)).toBe("http://localhost:8000");
    expect(resolveApiBase("http://localhost:8000/")).toBe("http://localhost:8000");
  });
  it("휴대폰에서 PC 의 IP 로 열면 서버 주소도 그 IP 로 바꾼다", () => {
    expect(resolveApiBase("http://localhost:8000", "192.168.0.5")).toBe("http://192.168.0.5:8000");
  });
  it("PC 에서 localhost 로 열거나, 배포한 서버 주소면 그대로 둔다", () => {
    expect(resolveApiBase("http://localhost:8000", "localhost")).toBe("http://localhost:8000");
    expect(resolveApiBase("https://api.example.com", "192.168.0.5")).toBe("https://api.example.com");
  });
});

describe("toMythStory", () => {
  it("서버의 snake_case 를 화면 모양으로 바꾼다", () => {
    const s = toMythStory(RAW_STORY);
    expect(s.publicTitle).toBe("설문대할망");
    expect(s.image).toEqual({
      src: "/myth/stories/seolmundae.jpg",
      alt: "돌 그릇들",
      credit: "Bernard Gagnon",
      license: "CC0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:x.jpg",
    });
  });
  it("권역·출처·유의점을 그대로 옮긴다", () => {
    const s = toMythStory({ ...RAW_STORY, caution: "출처 논란" });
    expect(s.area).toBe("동부");
    expect(s.sources).toEqual([{ title: "나무위키 「설문대할망」", url: "https://namu.wiki/w/x" }]);
    expect(s.caution).toBe("출처 논란");
  });
  it("옛 서버라 권역·출처·유의점이 없거나 모르는 권역이면 섬 전체·빈 목록으로", () => {
    const old: ApiMythStory = { ...RAW_STORY };
    delete old.area;
    delete old.sources;
    delete old.caution;
    const s = toMythStory(old);
    expect([s.area, s.sources, s.caution]).toEqual([null, [], null]);
    expect(toMythStory({ ...RAW_STORY, area: "부산" }).area).toBeNull();
  });
  it("사진·지역이 비어 있어도 죽지 않는다", () => {
    const s = toMythStory({ ...RAW_STORY, place: null, region: null, image_url: null, image_credit: null, image_license: null, image_source_url: null });
    expect(s.place).toBeNull();
    expect(s.image.src).toBe("");
    expect(s.image.sourceUrl).toBeNull();
  });
});

describe("toMythPackage", () => {
  it("기간 한정이 없으면(null) undefined 로 바꾼다", () => {
    const raw = { id: "a", title: "t", myth: "m", nights: 0, price: 0, summary: "", season: null, days: [] };
    expect(toMythPackage(raw).season).toBeUndefined();
    expect(toMythPackage({ ...raw, season: "음력 2월 한정" }).season).toBe("음력 2월 한정");
  });
});

describe("fetchMythData", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("세 주소를 불러 화면 모양으로 돌려준다", async () => {
    const answers: Record<string, unknown> = {
      "/myth/stories": { items: [RAW_STORY], total: 1 },
      "/myth/packages": [],
      "/myth/gods": [{ id: "seolmundae", name: "설문대할망", role: "여신", story: "이야기", places: ["돌문화공원"] }],
    };
    vi.stubGlobal("fetch", async (url: string) => {
      const path = new URL(url).pathname;
      return new Response(JSON.stringify(answers[path]), { status: 200 });
    });
    const data = await fetchMythData();
    expect(data.stories[0].publicTitle).toBe("설문대할망");
    expect(data.packages).toEqual([]);
    expect(data.gods).toEqual([{ id: "seolmundae", name: "설문대할망", role: "여신", story: "이야기", places: ["돌문화공원"] }]);
  });

  it("서버가 꺼져 있으면 status 0 의 ApiError", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("fetch failed");
    });
    const err = await fetchMythData().catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(0);
  });

  it("서버가 오류로 답하면 그 detail 을 그대로 전한다", async () => {
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ detail: "DB 오류" }), { status: 500 }));
    const err = await fetchMythData().catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(500);
    expect(err.message).toBe("DB 오류");
  });
});
