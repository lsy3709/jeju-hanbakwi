"""신화 여행 주소. docs/api.md 의 "신화 여행" 약속을 지키는지 확인합니다."""

from services.myth import search_stories
from tests.fakes import MYTH_STORIES

STORY_FIELDS = {
    "id", "title", "kind", "hero", "place", "region", "summary", "story", "keywords", "public_title",
    "image_url", "image_alt", "image_credit", "image_license", "image_source_url",
    "area", "sources", "caution",
}


def test_stories_in_screen_order(client):
    body = client.get("/myth/stories").json()
    assert body["total"] == 4
    assert [s["id"] for s in body["items"]] == ["seolmundae", "samseong", "yeongdeung", "chogong"]
    # 정렬용 sort_order 는 응답에 나오지 않습니다
    assert set(body["items"][0]) == STORY_FIELDS


def test_stories_filter_by_kind(client):
    body = client.get("/myth/stories", params={"kind": "본풀이"}).json()
    assert [s["id"] for s in body["items"]] == ["samseong", "chogong"]
    assert body["total"] == 2


def test_stories_bad_kind_is_rejected(client):
    assert client.get("/myth/stories", params={"kind": "동화"}).status_code == 422


def test_stories_search_and_kind_together(client):
    body = client.get("/myth/stories", params={"kind": "전설", "q": "할망"}).json()
    assert [s["id"] for s in body["items"]] == ["seolmundae"]
    assert client.get("/myth/stories", params={"q": "없는이야기"}).json() == {"items": [], "total": 0}


def test_search_ignores_spaces_and_looks_at_keywords():
    assert [s["id"] for s in search_stories(MYTH_STORIES, "설문대 할망")] == ["seolmundae"]
    assert [s["id"] for s in search_stories(MYTH_STORIES, "무조신")] == ["chogong"]      # 낱말
    assert [s["id"] for s in search_stories(MYTH_STORIES, "칠머리당")] == ["yeongdeung"]  # 장소
    # 장소가 없는(None) 이야기가 있어도 죽지 않습니다
    assert len(search_stories(MYTH_STORIES, "  ")) == 4


def test_stories_filter_by_area(client):
    body = client.get("/myth/stories", params={"area": "제주시"}).json()
    assert [s["id"] for s in body["items"]] == ["samseong", "yeongdeung"]
    # 권역과 종류를 함께
    both = client.get("/myth/stories", params={"area": "제주시", "kind": "본풀이"}).json()
    assert [s["id"] for s in both["items"]] == ["samseong"]


def test_stories_bad_area_is_rejected(client):
    assert client.get("/myth/stories", params={"area": "부산"}).status_code == 422


def test_story_sources_and_caution(client):
    story = client.get("/myth/stories/yeongdeung").json()
    assert story["area"] == "제주시"
    assert story["caution"] == "살아 있는 신앙의 당이에요"
    assert story["sources"][0] == {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}
    # 장소가 없는 이야기는 권역도 없습니다(화면에서 "섬 전체")
    assert client.get("/myth/stories/chogong").json()["area"] is None


def test_story_detail_and_404(client):
    assert client.get("/myth/stories/seolmundae").json()["hero"] == "설문대할망"
    missing = client.get("/myth/stories/nothing")
    assert missing.status_code == 404
    assert "detail" in missing.json()


def test_packages_with_days(client):
    packages = client.get("/myth/packages").json()
    assert [p["id"] for p in packages] == ["seolmundae", "samseong"]
    assert packages[0]["days"][0]["stops"][0]["place"] == "제주돌문화공원"
    assert "sort_order" not in packages[0]


def test_gods(client):
    gods = client.get("/myth/gods").json()
    assert [g["name"] for g in gods] == ["설문대할망", "영등할망"]
    assert gods[0]["places"] == ["제주돌문화공원"]
