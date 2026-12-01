# 제주 신화·전설 샘플 데이터 (20개)

데이터: DB `myth_stories` 테이블(`supabase/seed_myth.sql`, 서버 `GET /myth/stories`) · 모양·거르기 함수: `web/src/lib/myth-stories.ts` · 사진: `web/public/myth/stories/` · 테스트: `web/src/lib/myth-stories.test.ts`(사진 파일이 모두 있는지 포함)

## 1. 공공데이터에서 찾은 것

- **제주특별자치도_제주신화정보** (공공데이터포털 [15058603](https://www.data.go.kr/data/15058603/openapi.do), 이용허락범위 제한 없음)
  - 실제 주소: `https://www.jeju.go.kr/tool/openapi/jejumythservice/jejumythlist/?page=1&pageSize=200` (키 없이 XML, 2026-12-01 기준 182건)
  - 안내서: [제주도청 OpenAPI 가이드 E09](https://www.jeju.go.kr/help/open.htm?act=view&seq=1075389)
- **받을 수 있는 것**: 제목, 자료형태(사진·이미지·애니메이션·전자책·동영상), 발행자, 저작권자, 발행일, 이미지 주소
- **없는 것**: 줄거리, 장소, 좌표 → 그래서 이 데이터만으로는 화면을 만들 수 없습니다.

그래서 이렇게 만들었습니다.

1. 182건 중 신화·전설 제목을 골라 `publicTitle` 에 그대로 적었습니다(20개 중 17개).
2. 줄거리·장소·주인공은 널리 전해지는 이야기를 짧게 직접 요약한 **샘플**입니다. 판본마다 내용이 다를 수 있어 "전해집니다"로만 적었습니다.
3. 공공데이터에 같은 제목이 없는 3개(등경돌, 요왕, 돌하르방)는 `publicTitle: null` 입니다.

공공데이터의 그림·애니메이션은 저작권자가 제주특별자치도(일부 출판사·대학)로 되어 있어 쓰지 않았습니다.

## 2. 사진 (모두 CC0 또는 퍼블릭 도메인)

위키미디어 공용에서 **CC0 · 퍼블릭 도메인만** 골랐습니다. 저작자 표시 의무가 없지만, 출처를 남겨 둡니다.
가로 960px로 줄인 사본입니다(「한라장촉」만 원본 800px). 사진은 이야기 장면이 아니라 이야기가 깃든 장소이거나 분위기가 닮은 곳이며, 데이터의 `alt` 에는 사진에 실제로 보이는 것을 적었습니다.

| 파일 | 이야기 | 사진 속 모습 | 저작자 | 라이선스 | 원본 |
|---|---|---|---|---|---|
| `seolmundae.jpg` | 섬을 빚은 설문대할망 | 제주돌문화공원 돌 그릇 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Jeju_Stone_Park_04.jpg) |
| `obaek-janggun.jpg` | 설문대할망과 오백장군 | 제주돌문화공원 돌기둥 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Jeju_Stone_Park_07.jpg) |
| `deunggyeongdol.jpg` | 등잔을 올린 등경돌 | 성산일출봉 길가의 큰 바위 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_03.jpg) |
| `samseonghyeol.jpg` | 땅에서 솟은 세 신인 | 삼성혈 경내 전각 | Abasaa | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Samseonghyeol_03.JPG) |
| `cheonjiwang.jpg` | 해와 달이 둘이던 시절 | 성산일출봉 분화구 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_01.jpg) |
| `jacheongbi.jpg` | 씨앗을 가져온 자청비 | 성산 마을과 풀밭 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Seongsan,_Jeju_Island.jpg) |
| `yeongdeung.jpg` | 바람을 몰고 오는 영등할망 | 바다 건너 우도 | Abasaa | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Udo_Island_01.JPG) |
| `yowang.jpg` | 해녀를 지키는 요왕 | 해녀 조각상 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Statue_of_Haenyeo.jpg) |
| `ieodo.jpg` | 돌아오지 않는 섬, 이어도 | 옛 제주 해녀 흑백 사진 | 평범사(Heibonsha), 보호 기간 만료 | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Ama_divers(Jeju-do).JPG) |
| `sanbangsan.jpg` | 하늘로 던져진 봉우리, 산방산 | 산방산 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Sanbangsan_Mountain_01.jpg) |
| `sanbangdeok.jpg` | 산방굴의 눈물, 산방덕이 | 산방산 기슭 계단길 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Sanbangsan_Mountain_02.jpg) |
| `yongmeori.jpg` | 용머리와 고종달 | 용머리해안 | Bernard Gagnon | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Yongmeori_Coast.jpg) |
| `yongduam.jpg` | 하늘로 오르지 못한 용두암 | 용두암 | Jeong seolah | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Yongduam_in_jeju.jpg) |
| `baengnokdam.jpg` | 흰 사슴이 마시는 물, 백록담 | 백록담 | AndiW | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Hallasan_2.jpg) |
| `ahunahopgol.jpg` | 하나가 모자란 아흔아홉골 | 탐라순력도 「한라장촉」(1702) | 작가 미상 | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Hallajangchok.jpg) |
| `jeongbang.jpg` | 정방폭포와 서불과차 | 정방폭포 | Abasaa | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Jeongbang_Waterfall_01.JPG) |
| `cheonjeyeon.jpg` | 선녀가 내려오는 천제연 | 천제연폭포 | Abasaa | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Cheonjeyeon_Waterfall_02.JPG) |
| `cheonjiyeon.jpg` | 여의주를 문 천지연의 용 | 천지연폭포 | Abasaa | 퍼블릭 도메인 | [보기](https://commons.wikimedia.org/wiki/File:Cheonjiyeon_Waterfall.JPG) |
| `yeonbukjeong.jpg` | 북쪽을 그리는 연북정 | 연북정 | Nt | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Yeonbukjeong_1.jpg) |
| `dolhareubang.jpg` | 마을을 지키는 돌하르방 | 돌하르방 셋 | lumoplank | CC0 | [보기](https://commons.wikimedia.org/wiki/File:Oreums_of_Jeju_-_JejuOreums2532.jpg) |

## 3. 알맞은 무료 사진을 찾지 못한 이야기

혼인지(세 공주), 궤네깃도(김녕 궤네기굴), 김녕사굴 뱀, 백주또(송당 본향당), 수월봉 녹고물, 외돌개, 비양도는 CC0·퍼블릭 도메인 사진을 찾지 못해 이번 20개에서 뺐습니다. 직접 찍은 사진이 생기면 같은 모양으로 더하면 됩니다.
