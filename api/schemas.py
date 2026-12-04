"""주고받는 자료의 모양. docs/api.md 와 같아야 합니다."""

from pydantic import BaseModel, Field


class Spot(BaseModel):
    id: int
    title: str
    category: str
    area: str
    address: str = ""
    lat: float | None = None
    lng: float | None = None
    image_url: str | None = None
    image_credit: str | None = None       # 사진 출처 표시 (저작자 · 라이선스)
    image_source_url: str | None = None   # 사진 원본 설명 쪽 주소
    overview: str = ""
    one_liner: str = ""
    theme_tags: list[str] = []
    indoor: bool = False


class SpotList(BaseModel):
    items: list[Spot]
    total: int
    page: int
    size: int


class Meta(BaseModel):
    themes: list[str]
    areas: list[str]
    categories: list[str]


# ---------- 내 주제: 제주 신화 여행 ----------

class MythSource(BaseModel):
    title: str                             # 자료 이름 (예: "나무위키 「설문대할망」")
    url: str | None = None                 # 책처럼 주소가 없으면 null


class MythStory(BaseModel):
    id: str                                # 글자 id (예: "seolmundae"). 웹 주소·사진 이름과 같습니다
    title: str
    kind: str                              # 본풀이 · 전설 · 민속신앙
    hero: str                              # 이야기의 주인공(신·사람)
    place: str | None = None               # 이야기가 깃든 장소. 없으면 null
    region: str | None = None              # 제주시 · 서귀포시 · null
    summary: str = ""
    story: str = ""
    keywords: list[str] = []
    public_title: str | None = None        # 공공데이터 "제주신화정보"의 같은 이야기 제목
    image_url: str | None = None           # 웹 public 폴더 안 경로 (예: /myth/stories/seolmundae.jpg)
    image_alt: str = ""
    image_credit: str | None = None
    image_license: str | None = None
    image_source_url: str | None = None
    area: str | None = None                # 권역: 제주시 · 동부 · 서부 · 서귀포 · 한라산 · null(섬 전체)
    sources: list[MythSource] = []         # 이야기를 정리할 때 본 자료
    caution: str | None = None             # 카드에 짧게 붙이는 유의점(방문 예절 · 출처 논란 등)


class MythStoryList(BaseModel):
    items: list[MythStory]
    total: int


class MythStop(BaseModel):
    time: str                              # 오전 · 오후 · 저녁
    place: str
    story: str


class MythDay(BaseModel):
    day: int
    title: str
    stops: list[MythStop]


class MythPackage(BaseModel):
    id: str
    title: str
    myth: str
    nights: int
    price: int                             # 예시 가격(원)
    summary: str = ""
    season: str | None = None
    days: list[MythDay]


class MythGod(BaseModel):
    id: str
    name: str
    role: str = ""
    story: str = ""
    places: list[str] = []


class User(BaseModel):
    id: str
    email: str | None = None
