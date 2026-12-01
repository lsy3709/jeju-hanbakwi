# 신화 여행 화면 이미지 생성 프롬프트 (외부 AI 도구용 · 짚 파일로 넘기기)

> 2026-12-01 개정: 이야기 62개 · 신 8명 · 스토리 라인 패키지 5개로 바뀐 지금 화면에 맞춘 **53장**입니다.
> 그림을 아래 이름 그대로 저장해 **짚 파일 하나**로 주시면, 풀어서 바로 화면에 연결합니다.
> 그림체: **이누야샤 애니메이션 같은 그림체**(작품 이름 대신 그림체를 풀어서 적음). 옷·건물이 일본풍으로 바뀌기 쉬워 **제주 전통**을 Prompt·Avoid 양쪽에 적었습니다.

## 1. 넘겨 주실 짚 파일 모양

- 짚 파일 이름: `myth-images.zip`
- 짚 안의 폴더 모양은 **아래와 똑같이** 해 주세요. 짚을 풀면 그대로 `web/public/myth/` 에 들어갑니다.

```
myth-images.zip
├── hero.jpg
├── season-yeongdeunggut.jpg
├── god-seolmundae.jpg
├── god-samseong.jpg
├── god-yeongdeung.jpg
├── god-baekjuddo.jpg
├── god-gwenegitdo.jpg
├── god-jacheongbi.jpg
├── god-ilrwe.jpg
├── god-barameutto.jpg
├── places/
│   └── heukdwaeji.jpg
└── stories/
    ├── samsaseok.jpg
    ├── hwabuk-mireuk.jpg
    ├── jocheonseok.jpg
    ├── malmeori.jpg
    ├── yongyeon.jpg
    ├── gwangpyeongdang.jpg
    ├── gangchogwanmul.jpg
    ├── songdang.jpg
    ├── deokcheon.jpg
    ├── wahul.jpg
    ├── wasan.jpg
    ├── gimnyeong-gwe.jpg
    ├── dureoksan.jpg
    ├── garitbaengdi.jpg
    ├── woljeong.jpg
    ├── sincheon-hyeon.jpg
    ├── yonggung-olle.jpg
    ├── susan-jinan.jpg
    ├── seongeup.jpg
    ├── tosan.jpg
    ├── gasi.jpg
    ├── jangsumul.jpg
    ├── hwangdari.jpg
    ├── soe-jugeun-mot.jpg
    ├── biyangdo.jpg
    ├── suwon-yeongdeung.jpg
    ├── suwolbong.jpg
    ├── samban.jpg
    ├── chagwido.jpg
    ├── jeolbuam.jpg
    ├── seogwi-bonhyang.jpg
    ├── oedolgae.jpg
    ├── seopseom.jpg
    ├── jorogwe.jpg
    ├── gogeunsan.jpg
    ├── yeoumul.jpg
    ├── gangjeong.jpg
    ├── gunsan.jpg
    ├── yubanseok.jpg
    ├── marado.jpg
    ├── muljangori.jpg
    └── sancheondan.jpg
```

규칙 (지키면 제가 손대지 않고 바로 넣을 수 있어요):

1. **파일 이름은 각 블록의 `File:` 그대로** — 영어 소문자·하이픈, 확장자 `.jpg`. (`.png` 로 나오면 그대로 주셔도 제가 바꿉니다)
2. **크기는 `File:` 줄의 가로×세로**. 조금 달라도 되지만 **비율**(16:9 · 4:5 · 4:3)은 꼭 맞춰 주세요. 화면에서 잘리는 자리가 비율로 정해져 있습니다.
3. 한 장 **1MB 이하**면 좋습니다(크면 제가 줄입니다).
4. `stories/` 안에 **이 목록에 없는 이름은 넣지 마세요.** 그 폴더에는 이미 진짜 사진 20장(위키미디어)이 있어서, 같은 이름이면 덮어써집니다.
5. 마음에 안 들어 빼고 싶은 그림은 **빼고 주셔도 됩니다.** 없는 자리는 지금처럼 사진 자리로 남습니다.
6. 짚과 함께 **만든 도구 이름**(예: Midjourney v7, ChatGPT 이미지 생성)을 알려 주세요. 카드의 '사진:' 줄에 `AI 생성 그림 (도구 이름)` 으로 적어 진짜 사진으로 오해하지 않게 합니다.

## 2. 쓰는 방법

### A. 대화형 AI (ChatGPT 등 — 그림을 만들고 짚까지 묶어 주는 도구)

1. 아래 **처음 보낼 말**을 먼저 붙여 넣습니다.
2. 그다음 각 그림 블록(```` ``` ```` 안 전체: `File` · `Prompt` · `Avoid` 세 줄)을 하나씩 또는 몇 개씩 붙여 넣습니다.
3. 다 만들면 "짚으로 묶어 줘" 라고 말해 `myth-images.zip` 을 내려받습니다. 대화가 길어져 끊기면, 나눠서 받은 짚 여러 개를 주셔도 됩니다.

**처음 보낼 말**
```
I will send you image requests. Each request has three lines:
  File: <path/name.jpg> | <width>x<height> | JPG
  Prompt: <what to draw>
  Avoid: <things that must not appear>
For each request: generate ONE image from the Prompt at exactly that aspect ratio, do not draw the file name or any text in the image,
follow Avoid as a negative prompt, then save it as a JPG with exactly the given path and name (keep folders like stories/ and places/).
Keep the same art style and character design across all images; use the first good image as the style reference.
When I say "zip", put every saved file into one archive named myth-images.zip, keeping the folder paths, and give me the download link.
Do not rename, renumber or translate the file names.
```

### B. 그림만 만드는 도구 (Midjourney · Stable Diffusion 등)

- `Prompt:` 뒤의 글만 복사해 넣고, 비율을 맞춥니다. Midjourney 는 끝에 `--ar 16:9` / `--ar 4:5` / `--ar 4:3` 을 붙이고, `Avoid:` 내용은 `--no` 뒤에 붙입니다.
- 내려받은 그림의 이름을 `File:` 이름으로 바꾸고, 위 1번 모양대로 폴더에 넣어 짚으로 묶습니다.
- 한 장이 마음에 들면 그 그림을 스타일 참고(레퍼런스)로 나머지에 쓰면 그림체가 맞춰집니다.

### 알아 둘 점

- **진짜 사진과 섞임**: 이야기 카드 20장은 위키미디어의 진짜 사진입니다. 새 그림이 애니 그림체라 한 목록 안에서 사진과 그림이 섞여 보입니다. 통일하고 싶으면 그 20장용 프롬프트도 드릴게요.
- **살아 있는 신앙의 당**(덕천·와흘·와산·토산·황다리궤당·강정 등)은 굿 장면이나 사람 없이, 바깥에서 본 신목·돌담·제단만 그리도록 적었습니다.
- **어두운 이야기**(수산진성 진안할망·신천 현씨일월·수월봉 녹고물·마라도)는 희생·죽음 장면 없이 풍경과 상징으로만 그리도록 적었습니다.
- 실제 장소의 정확한 모습이 아니라 분위기용 그림입니다. 카드에는 'AI 생성 그림'으로 표시합니다.

## 3. 인물 설정표

신 그림은 이 표대로 만들었습니다. 나이·성격·옷이 어긋나면 이 표를 기준으로 다시 요청해 주세요. 옷은 모두 **옛 제주 옷**(갈옷 · 해녀 물옷 · 정동벌립 · 가죽감태 · 짚신 · 구덕 등)을 바탕으로, 신분에 따라 비단 저고리·도포·무관 차림을 더했습니다.

| 신 | 나이 | 성격 | 외모 | 옷 | 소품 | 장면 |
|---|---|---|---|---|---|---|
| 설문대할망 | 60대 할머니 모습의 거인 | 너그럽고 장난기 많음, 힘이 셈, 오백 아들을 끔찍이 아낌 | 산만큼 큰 넉넉한 몸, 볕에 그을린 얼굴의 웃음 주름, 웃는 눈, 희끗한 아주 긴 검은 머리를 끝에서 짚끈으로 묶음, 크고 굵은 손 | 감물 들인 갈옷 저고리(갈적삼)와 아주 넓은 갈옷 치마(치마폭에 흙), 속에 밑단이 덜 지어져 실밥이 날리는 흰 명주 속치마, 맨발 | 큰 나무 주걱, 검은 무쇠 솥 | 한라산 자락 큰 솥에 오백 아들의 죽을 쑤는 밤, 김이 하늘로 오름 |
| 고·양·부 삼신인 | 20대 청년 셋 | 거칠고 당당한 사냥꾼. 맏이 고을나는 의젓함, 둘째 양을나는 날렵하고 용맹, 막내 부을나는 밝고 호기심 많음 | 햇볕에 탄 얼굴, 상투 없이 뒤로 묶은 검은 머리, 셋의 얼굴형·체격이 뚜렷이 다름 | 고을나: 검은 털 가죽감태(모자)와 무릎까지 오는 털가죽 두루마기 / 양을나: 갈색 가죽 조끼, 갈옷 바지, 가죽발레(행전) / 부을나: 흰 털 망토, 갈옷 바지, 짚신 | 활, 창, 사냥 그물 | 삼성혈 세 구멍에서 빛과 함께 솟아오르는 밤 숲 |
| 영등할망 | 70대 할머니 | 바람처럼 자유롭고 씩씩함, 엄하지만 바다 사람들에게 인정 많음 | 깊은 주름, 날카롭지만 따뜻한 눈, 하얗게 센 아주 긴 머리가 바람에 크게 휘날림, 바닷바람에 그을린 마른 몸 | 해녀 물옷 — 흰 무명 물적삼, 옆을 끈으로 묶는 검은 무명 물소중이, 흰 물수건, 그 위에 띠풀로 엮은 우장(비옷), 허리에 짚 씨앗 주머니, 맨발 | 테왁(박 부표), 빛나는 씨앗 | 거센 바람과 물결 위로 포구에 다가오며 바다에 씨앗을 뿌림, 아래에 작은 테우 |
| 금백주(백주또)·소천국 | 둘 다 50대 | 금백주: 단정하고 위엄 있는 현명한 농사의 여신 / 소천국: 덩치 크고 거친 사냥꾼, 고집이 셈 | 금백주: 단아한 얼굴, 은비녀를 꽂은 쪽진 머리 / 소천국: 덥수룩한 수염, 굵은 팔, 햇볕에 탄 얼굴 | 금백주: 짙은 초록 비단 저고리와 긴 남색 치마, 그 위에 갈옷 앞치마, 짚신 / 소천국: 가죽감태, 털가죽 두루마기, 가죽발레, 가죽신 | 금백주: 오곡 이삭 다발 / 소천국: 활과 화살통, 옆에 누운 소 | 송당 신당의 큰 팽나무 아래 등을 돌린 듯 서로 다른 곳을 보는 부부, 둘레로 흩어지는 작은 빛(자식 신 368명) |
| 궤눼깃도 | 15~20세 청년 | 장난꾸러기에 겁 없고 자유분방, 용감함(어릴 때 아버지 수염을 잡아당겨 바다에 버려짐) | 날렵하고 단단한 몸, 짙은 눈썹, 장난스러운 미소, 뒤로 높이 묶은 검은 머리 | 용궁에서 장군이 되어 받은 조선 무관 차림 — 붉은 상모 달린 검은 전립, 남색 철릭(주름 치마가 달린 긴 옷), 붉은 띠, 가죽 목화(장화). 소매 끝으로 안에 입은 갈옷이 보임 | 부서진 쇠사슬, 깨진 무쇠 석함 | 밤바다 현무암 해안에 쇠 석함을 부수고 걸어 나옴, 뒤에 바다빛과 김녕의 얕은 굴(궤) |
| 자청비 | 16~18세 처녀 | 영리하고 당차며 적극적, 사랑과 농사를 스스로 이뤄 냄 | 밝고 또렷한 얼굴, 장난기 있는 눈, 한 갈래로 길게 땋아 붉은 댕기를 맨 머리 | 남장한 선비 차림 — 머리에서 미끄러지는 검은 유건(선비 두건), 옥색 도포를 흰 바지저고리 위에 헐렁하게 걸침, 짚신. 땋은 머리와 붉은 댕기가 드러남 | 서천꽃밭의 빛나는 꽃(환생꽃), 손에 쥔 오곡 씨앗 | 별 뜬 밤의 누런 보리밭, 반딧불 같은 빛이 올라옴 |
| 일뤠할망 | 30대 여인 | 다정하고 참을성 많음, 슬픔을 견딘 강인함, 아픈 아이를 고쳐 줌 | 단아하고 따뜻한 얼굴, 산호 비녀를 꽂은 쪽진 머리 | 용궁 출신을 드러내는 연한 옥빛 비단 저고리와 흰 긴 치마, 진주 노리개. 어깨에 제주 무명 포대기를 둘러 아기를 업거나 안음 | 잠든 아기, 약초를 담은 작은 대바구니(구덕), 일곱 개의 작은 빛(일곱 아들) | 고요한 밤 바닷가 현무암 위, 수평선에 희미한 마라도 |
| 바람웃또·고산국·지산국 | 바람웃또 30대 남자 · 고산국 30대 초 여인(언니) · 지산국 20세 처녀(동생) | 바람웃또: 잘생기고 풍류를 즐기나 우유부단 / 고산국: 기가 세고 당당한 활의 명수 / 지산국: 아름답고 수줍음 | 바람웃또: 수염 없는 갸름한 얼굴 / 고산국: 날카로운 눈매, 쪽진 머리 / 지산국: 앳된 얼굴, 붉은 댕기 땋은 머리 | 바람웃또: 하늘색 도포에 검은 갓, 소매에서 바람이 회오리침 / 고산국: 붉은 저고리와 검은 치마, 소매를 묶은 활쏘기 차림, 허리에 화살통 / 지산국: 분홍 저고리와 옥색 치마, 짚신 | 고산국의 활과 화살 | 바람 부는 밤 언덕, 땅에 꽂힌 화살 한 대로 갈라지는 언덕, 아래로 세 마을 불빛 |

이야기 그림에 나오는 사람들도 나이와 옛 제주 옷을 적었습니다: 60대 어부 윤 동지(갈옷·정동벌립), 40대 여자 심방(흰 두루마기·남색 쾌자), 17세 현씨 누이(갈옷·붉은 댕기), 40대 해녀 송댁·30대 해녀(물옷), 20대 선비 윤무순(갓·도포), 40대 장군 김통정(고려 갑옷), 60대 훈장(도포·탕건·갓), 영등굿의 마을 사람들(갈옷·물옷).

옛 제주 옷 낱말(프롬프트마다 영어로 붙어 있음): **갈옷** 감물 들인 붉은 갈색 무명 일옷 · **물옷** 해녀의 흰 물적삼과 검은 물소중이, 흰 물수건 · **정동벌립** 넝쿨로 엮은 챙 넓은 모자 · **가죽감태** 사냥꾼·목자의 가죽·털 모자와 털옷, 가죽발레 · **짚신** · **구덕** 등에 지는 대바구니 · 여인은 쪽진 머리와 비녀, 처녀는 한 갈래 땋은 머리와 붉은 댕기.

## 4. 목록 (모두 53장)

| 번호 | 파일 | 그림 | 쓰이는 곳 |
|---|---|---|---|
| 1 | `hero.jpg` | 첫 화면 · 한라산과 설문대할망 | 첫 화면 큰 카드 |
| 2-1 | `god-seolmundae.jpg` | 설문대할망 — 죽 쑤는 어머니 | 제주의 신들 |
| 2-2 | `god-samseong.jpg` | 고·양·부 삼신인 — 땅에서 솟아남 | 제주의 신들 |
| 2-3 | `god-yeongdeung.jpg` | 영등할망 — 바람과 씨앗 | 제주의 신들 |
| 2-4 | `god-baekjuddo.jpg` | 금백주(백주또)·소천국 — 신들의 어머니와 사냥꾼 남편 | 제주의 신들 |
| 2-5 | `god-gwenegitdo.jpg` | 궤눼깃도 — 바다를 건너온 영웅 | 제주의 신들 |
| 2-6 | `god-jacheongbi.jpg` | 자청비 — 농사의 여신 | 제주의 신들 |
| 2-7 | `god-ilrwe.jpg` | 일뤠할망 — 아이를 지키는 용왕의 딸 | 제주의 신들 |
| 2-8 | `god-barameutto.jpg` | 바람웃또·고산국·지산국 — 서귀포 세 마을의 신 | 제주의 신들 |
| 3 | `season-yeongdeunggut.jpg` | 음력 2월 · 영등굿 | 음력 2월 한정 구역 |
| 4-1 | `stories/samsaseok.jpg` | 삼사석 — 도읍을 정한 화살 | 이야기 카드 |
| 4-2 | `stories/hwabuk-mireuk.jpg` | 화북 포구 — 바다에서 건진 돌미륵 | 이야기 카드 |
| 4-3 | `stories/jocheonseok.jpg` | 조천석 — 하늘에 제사한 돌 | 이야기 카드 |
| 4-4 | `stories/malmeori.jpg` | 말머리 — 바다로 들어간 백마 | 이야기 카드 · 장소 카드 · '용과 백마' 패키지 |
| 4-5 | `stories/yongyeon.jpg` | 용연 — 비를 부른 굿 | 이야기 카드 · 장소 카드 · '용과 백마' 패키지 휴대폰 화면 |
| 4-6 | `stories/gwangpyeongdang.jpg` | 노형 광평당 — 밥 한 그릇의 은혜 | 이야기 카드 |
| 4-7 | `stories/gangchogwanmul.jpg` | 신촌 강초관물 — 비둘기가 날아간 샘 | 이야기 카드 |
| 4-8 | `stories/songdang.jpg` | 송당리 — 신들의 고향 | 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 휴대폰 화면 |
| 4-9 | `stories/deokcheon.jpg` | 덕천리 본향당 | 이야기 카드 · 장소 카드 |
| 4-10 | `stories/wahul.jpg` | 와흘리 본향당 — 쫓겨난 여신 | 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 휴대폰 화면 |
| 4-11 | `stories/wasan.jpg` | 와산리 불돗당 — 아이를 지키는 신 | 이야기 카드 |
| 4-12 | `stories/gimnyeong-gwe.jpg` | 김녕리 궤 — 바다를 건너온 영웅 | 이야기 카드 · 장소 카드(김녕리 궤 · 김녕리) · 패키지 2곳 |
| 4-13 | `stories/dureoksan.jpg` | 두럭산 — 보름에만 드러나는 바닷속 산 | 이야기 카드 · 장소 카드 |
| 4-14 | `stories/garitbaengdi.jpg` | 가릿뱅디 — 물을 데려간 흰 개 | 이야기 카드 |
| 4-15 | `stories/woljeong.jpg` | 월정리 — 소와 말을 비는 마불림제 | 이야기 카드 |
| 4-16 | `stories/sincheon-hyeon.jpg` | 신천리 — 현씨일월 | 이야기 카드 |
| 4-17 | `stories/yonggung-olle.jpg` | 용궁올레 — 남해용궁의 대문 | 이야기 카드 · 장소 카드 · '바다의 여신들' 패키지 |
| 4-18 | `stories/susan-jinan.jpg` | 수산진성 — 성을 지킨 아이 | 이야기 카드 |
| 4-19 | `stories/seongeup.jpg` | 성읍리 — 영주산과 무선돌 | 이야기 카드 |
| 4-20 | `stories/tosan.jpg` | 토산리 — 용왕의 딸 일뤠할망 | 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 |
| 4-21 | `stories/gasi.jpg` | 가시리 구석물당 — 중산간 마을의 씨점 | 이야기 카드 |
| 4-22 | `stories/jangsumul.jpg` | 항파두리 장수물 — 장군의 발자국 샘 | 이야기 카드 |
| 4-23 | `stories/hwangdari.jpg` | 상귀리 황다리궤당 — 남편을 쫓아낸 송씨할망 | 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 |
| 4-24 | `stories/soe-jugeun-mot.jpg` | 하가리 쇠 죽은 못 | 이야기 카드 |
| 4-25 | `stories/biyangdo.jpg` | 비양도 — 떠내려오다 멈춘 섬 | 이야기 카드 |
| 4-26 | `stories/suwon-yeongdeung.jpg` | 수원리 영등굿 | 이야기 카드 |
| 4-27 | `stories/suwolbong.jpg` | 고산 수월봉 · 녹고물 | 이야기 카드 |
| 4-28 | `stories/samban.jpg` | 당산봉 삼반석 | 이야기 카드 |
| 4-29 | `stories/chagwido.jpg` | 차귀도 — 돌이 된 막내아들 | 이야기 카드 |
| 4-30 | `stories/jeolbuam.jpg` | 용수리 절부암 | 이야기 카드 |
| 4-31 | `stories/seogwi-bonhyang.jpg` | 서귀본향당 — 바람웃또 | 이야기 카드 |
| 4-32 | `stories/oedolgae.jpg` | 외돌개 — 남편을 기다린 바위 | 이야기 카드 |
| 4-33 | `stories/seopseom.jpg` | 섶섬 · 문필봉 | 이야기 카드 |
| 4-34 | `stories/jorogwe.jpg` | 보목 조로궤당 — 일곱 형제를 살린 노인 | 이야기 카드 |
| 4-35 | `stories/gogeunsan.jpg` | 고근산 · 범섬 — 할망이 걸터앉은 산 | 이야기 카드 · 장소 카드 · '설문대할망의 섬 만들기' 패키지 |
| 4-36 | `stories/yeoumul.jpg` | 여우물 | 이야기 카드 |
| 4-37 | `stories/gangjeong.jpg` | 강정 · 새당 | 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 |
| 4-38 | `stories/gunsan.jpg` | 군산 — 하룻밤에 솟은 산 | 이야기 카드 · 장소 카드 · '용과 백마' 패키지 |
| 4-39 | `stories/yubanseok.jpg` | 화순 유반석 · 무반석 | 이야기 카드 |
| 4-40 | `stories/marado.jpg` | 마라도 — 해녀를 지키는 할망 | 이야기 카드 · 장소 카드 · 패키지 2곳 |
| 4-41 | `stories/muljangori.jpg` | 물장오리 — 할망이 잠긴 산정호수 | 이야기 카드 |
| 4-42 | `stories/sancheondan.jpg` | 산천단 — 한라산신제 제단 | 이야기 카드 |
| 4-43 | `places/heukdwaeji.jpg` | 흑돼지 식사 | 장소 카드('돼지고기 금기와 제주 음식' 패키지) |

이미 진짜 사진이 있어 **새로 만들지 않는** 장소 카드·패키지 휴대폰 화면:

| 장소 | 그대로 쓸 사진 | 쓰이는 곳 |
|---|---|---|
| 한라산 영실 | `stories/obaek-janggun.jpg` | 장소 카드 · '설문대할망의 섬 만들기' 휴대폰 화면 |
| 산방산 | `stories/sanbangsan.jpg` | 장소 카드 |
| 성산일출봉 | `stories/deunggyeongdol.jpg` | 장소 카드 |
| 우도 | `stories/yeongdeung.jpg` | 장소 카드 · '바다의 여신들' 휴대폰 화면 |
| 용두암 | `stories/yongduam.jpg` | 장소 카드 |

## 5. 그림 블록

블록 하나 = 그림 한 장입니다. 블록 전체(세 줄)를 복사해 쓰세요.

### 첫 화면 (16:9)

#### [1] 첫 화면 · 한라산과 설문대할망

- 쓰이는 곳: 첫 화면 큰 카드
- 내용: 해 질 녘 한라산과 겹겹의 오름 능선, 뒤 하늘에 치마폭의 흙을 붓는 거대한 설문대할망(신 설정표와 같은 모습). 왼쪽 아래는 글자 자리라 어둡고 단순하게.

```
[1] File: hero.jpg | 2400x1350 | JPG
Prompt: Epic wide landscape of Jeju Island at dusk: Hallasan volcano in the center-right, layers of rounded oreum hills fading into the distance, dark basalt stone walls in the foreground silhouette. Behind the mountain, filling the right side of the sky, the colossal creator goddess Seolmundae Halmang (looks like a kind grandmother in her sixties, smile wrinkles, very long black hair streaked with gray tied with a straw cord) bends down and pours soil from the fold of her huge reddish-brown persimmon-dyed galot skirt onto the summit of Hallasan; she also wears a galot jacket and a white silk underskirt with loose threads, barefoot; she is rendered paler with atmospheric perspective so she looks behind the island. Sky gradient from deep teal at the top to sunset orange at the horizon, a few small stars. Keep the lower-left 60% x 55% area dark and simple, empty for overlay text. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

### 제주의 신들 (8장, 4:5)

검정 바탕 구역이라 어두운 밤 분위기, 주인공은 가운데 세로 띠(휴대폰에서 양옆이 잘림). 신마다 옷 모양·색이 뚜렷하게 다릅니다.

#### [2-1] 설문대할망 — 죽 쑤는 어머니

- 쓰이는 곳: 제주의 신들
- 내용: 60대 할머니 모습의 거인 · 한라산 자락 큰 솥에 오백 아들의 죽을 쑤는 밤, 김이 하늘로 오름 (설정은 위 인물 설정표)

```
[2-1] File: god-seolmundae.jpg | 1200x1500 | JPG
Prompt: A giant creator goddess of Jeju (Seolmundae Halmang) who looks like a grandmother in her sixties: broad sturdy body as big as a mountain, sun-tanned kind face with smile wrinkles and laughing eyes, very long black hair streaked with gray tied at the end with a straw cord, big strong hands. Personality: generous, playful, mighty, deeply loving mother of five hundred sons. She wears a coarse reddish-brown persimmon-dyed galot jacket (gal-jeoksam) tied with a simple ribbon and an enormous wide galot wrap skirt, over a white silk underskirt whose hem is unfinished with loose threads fluttering; barefoot. Scene: on the slope of Hallasan at night she stirs porridge for her sons in an enormous black iron cauldron with a long wooden paddle, looking down lovingly; huge clouds of steam rise into the night sky; only the fire under the cauldron glows tangerine orange; faint Hallasan behind. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-2] 고·양·부 삼신인 — 땅에서 솟아남

- 쓰이는 곳: 제주의 신들
- 내용: 20대 청년 셋 · 삼성혈 세 구멍에서 빛과 함께 솟아오르는 밤 숲 (설정은 위 인물 설정표)

```
[2-2] File: god-samseong.jpg | 1200x1500 | JPG
Prompt: Three founding hunters of the ancient Tamna kingdom, young men in their twenties, rugged and proud, each with a clearly different face and build, sun-tanned skin, black hair tied back without a topknot. Center, slightly in front: Go-eulla, the eldest, calm and dignified, wearing a black fur leather cap (gajuk-gamtae) and a knee-length fur coat, holding a bow. Right: Yang-eulla, the second, quick and fierce, in a brown leather vest over galot trousers with leather leg wraps, holding a spear. Left: Bu-eulla, the youngest, bright and curious, in a white fur cape, galot trousers and straw sandals, a hunting net over his shoulder. Scene: they rise out of three holes in the earth in a forest clearing at night, beams of warm orange light shooting up from the holes, arranged in a triangle, dark green trees around. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-3] 영등할망 — 바람과 씨앗

- 쓰이는 곳: 제주의 신들
- 내용: 70대 할머니 · 거센 바람과 물결 위로 포구에 다가오며 바다에 씨앗을 뿌림, 아래에 작은 테우 (설정은 위 인물 설정표)

```
[2-3] File: god-yeongdeung.jpg | 1200x1500 | JPG
Prompt: A goddess of wind and sea (Yeongdeung Halmang) who looks like a grandmother in her seventies: deep wrinkles, sharp yet warm eyes, very long snow-white hair streaming wildly in the wind, lean sea-weathered body. Personality: free as the wind, vigorous, stern but kind to sea people. She wears the old Jeju haenyeo diving clothes (mulot): a white cotton long-sleeved mul-jeoksam top and a black cotton mulsojungi one-piece tied at the side, a white cotton headscarf with tails fluttering, over it a short rain cape woven from dried cogon grass, a small straw seed pouch at her waist, barefoot, a round gourd float (tewak) on a rope. Scene: arriving over stormy waves toward a Jeju harbor at night, scattering glowing orange seeds from her hand into the sea; lower third layered teal waves with white foam and a small Jeju log raft (teu) with a straw sail; moon in the upper left. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-4] 금백주(백주또)·소천국 — 신들의 어머니와 사냥꾼 남편

- 쓰이는 곳: 제주의 신들
- 내용: 둘 다 50대 · 송당 신당의 큰 팽나무 아래 등을 돌린 듯 서로 다른 곳을 보는 부부, 둘레로 흩어지는 작은 빛(자식 신 368명) (설정은 위 인물 설정표)

```
[2-4] File: god-baekjuddo.jpg | 1200x1500 | JPG
Prompt: The mother of Jeju's village gods and her husband, both in their fifties. Left: Geumbaekju (Baekjuddo), a dignified, wise goddess of farming with a graceful face, hair in a neat low bun with a silver hairpin (binyeo), wearing a deep green silk jeogori jacket and a long navy skirt with a reddish-brown galot apron over it, straw sandals, holding a bundle of five-grain stalks. Right: Socheonguk, her husband, a big rough stubborn hunter with a bushy beard, thick arms and a sun-tanned face, wearing a fur leather cap (gajuk-gamtae), a fur coat, leather leg wraps and leather shoes, a bow and quiver on his back, an ox lying beside him. Scene: they stand under a huge old hackberry tree at a Songdang village shrine encircled by a black basalt stone wall, half turned away from each other (they split up their household), low oreum hills behind; many small warm orange lights scatter outward from around them in all directions (their 368 children becoming village gods). Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-5] 궤눼깃도 — 바다를 건너온 영웅

- 쓰이는 곳: 제주의 신들
- 내용: 15~20세 청년 · 밤바다 현무암 해안에 쇠 석함을 부수고 걸어 나옴, 뒤에 바다빛과 김녕의 얕은 굴(궤) (설정은 위 인물 설정표)

```
[2-5] File: god-gwenegitdo.jpg | 1200x1500 | JPG
Prompt: A young wandering hero of Jeju (Gwenegitdo), the eighth son of the mother goddess, a youth of about eighteen: lean and tough, thick eyebrows, a mischievous grin, black hair tied high at the back. Personality: a fearless, free-spirited prankster and a brave hero (as a child he pulled his father's beard and was cast into the sea). He returns from the Dragon King's undersea palace as a great general, wearing a Joseon-era Korean military officer outfit: a black felt round-brimmed hat with a red tassel (jeollip), a dark navy long robe with a pleated skirt (cheollik), a red waist cord, leather boots; the reddish-brown galot sleeves of his old Jeju clothes show at his wrists. Scene: he steps out of a broken black iron chest on a dark basalt shore at night, broken chain in one hand, glowing teal sea-light swirling behind him, a low dark sea cave (gwe) in black basalt in the background. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-6] 자청비 — 농사의 여신

- 쓰이는 곳: 제주의 신들
- 내용: 16~18세 처녀 · 별 뜬 밤의 누런 보리밭, 반딧불 같은 빛이 올라옴 (설정은 위 인물 설정표)

```
[2-6] File: god-jacheongbi.jpg | 1200x1500 | JPG
Prompt: A goddess of agriculture (Jacheongbi), a bright, clever and bold maiden of about seventeen: a vivid face with playful eyes, her long black hair in a single braid tied with a red ribbon (daenggi). Personality: smart, daring and proactive, she wins love and the harvest by herself. She is disguised as a young male scholar: a black scholar's cloth cap (yugeon) slipping off her head, a pale jade-green scholar's robe (dopo) worn loosely over a white jeogori and trousers, straw sandals; the braid and red ribbon give her away. In one hand a glowing magical flower from the western flower garden, in the other a cupped handful of five grains glowing tangerine. Scene: standing in a golden barley field under a starry night sky, small lights rising from the field like fireflies. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-7] 일뤠할망 — 아이를 지키는 용왕의 딸

- 쓰이는 곳: 제주의 신들
- 내용: 30대 여인 · 고요한 밤 바닷가 현무암 위, 수평선에 희미한 마라도 (설정은 위 인물 설정표)

```
[2-7] File: god-ilrwe.jpg | 1200x1500 | JPG
Prompt: A daughter of the Dragon King (Ilrwe Halmang), a goddess who heals sick children, a woman in her thirties: a graceful warm face, hair in a low bun with a coral hairpin. Personality: gentle, patient, strong after enduring sorrow. She wears a pale jade-green silk jeogori jacket and a long white skirt with a pearl tassel ornament (norigae), and a plain white Jeju cotton baby-carrier cloth (podaegi) over her shoulder; she holds a sleeping baby, a small bamboo basket (gudeok) of medicinal herbs beside her. Scene: sitting on a black basalt rock by a quiet seashore at night, seven small warm orange lights (her seven sons) float around her, calm teal sea and the faint island of Marado on the horizon. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

#### [2-8] 바람웃또·고산국·지산국 — 서귀포 세 마을의 신

- 쓰이는 곳: 제주의 신들
- 내용: 바람웃또 30대 남자 · 고산국 30대 초 여인(언니) · 지산국 20세 처녀(동생) · 바람 부는 밤 언덕, 땅에 꽂힌 화살 한 대로 갈라지는 언덕, 아래로 세 마을 불빛 (설정은 위 인물 설정표)

```
[2-8] File: god-barameutto.jpg | 1200x1500 | JPG
Prompt: Three village gods of Seogwipo in a dramatic love-triangle scene. Center: Baram-utto, the wind god, a handsome clean-shaven man in his thirties, charming but indecisive, wearing a sky-blue scholar's robe (dopo) and a black horsehair gat hat, wind swirling out of his sleeves, looking torn. Left: the elder sister Gosanguk, a fierce, proud woman in her early thirties and a master archer, sharp eyes, hair in a low bun, in a red jeogori and black skirt with sleeves tied up for archery, a quiver at her waist, drawing a bow with the arrow aimed at the ground. Right: the younger sister Jisanguk, a shy, beautiful girl of about twenty with a braid and red ribbon, in a pink jeogori and jade skirt and straw sandals, hiding behind the wind god. Scene: a windy hill at night, an arrow stuck in the ground dividing the hill, three clusters of tiny village lights below. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Dark night mood, main figure(s) centered in the vertical middle band, full body visible, expressive face. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, yukata, hakama, obi belt, samurai armor, Chinese hanfu, Chinese dragon robe, Japanese shrine torii, modern clothing, sneakers, photorealistic, 3D render, wrong age, extra fingers, deformed hands
```

### 음력 2월 (4:3)

#### [3] 음력 2월 · 영등굿

- 쓰이는 곳: 음력 2월 한정 구역
- 내용: 이른 봄 바닷가의 영등굿. 갈옷 입은 할머니들, 물옷 입은 해녀, 심방을 작게 뒷모습으로.

```
[3] File: season-yeongdeunggut.jpg | 1200x900 | JPG
Prompt: A Korean seaside shamanic ritual for the wind goddess on an overcast early-spring day in Jeju: on the left a tall bamboo pole with long five-colored cloth strips (red, yellow, blue, green, white) streaming in the wind; in the center-right a small crowd of villagers seen from behind facing the sea, small figures without facial detail — older women in reddish-brown galot jackets and skirts with white cotton headscarves, haenyeo in white-and-black mulot diving clothes holding gourd floats, a female shaman in a white coat with a navy kwaeja vest; in the lower right a small straw boat being floated out on teal waves. The colored cloth is the only vivid color; mood is hopeful and windy. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

### 장소 · 이야기 (43장, 4:3)

이야기 카드 맨 위 그림이고, 같은 장소가 패키지의 장소 카드·휴대폰 화면에 나오면 같이 씁니다. 풍경 위주, 사람은 작게·뒷모습으로.

#### [4-1] 삼사석 — 도읍을 정한 화살

- 쓰이는 곳: 이야기 카드
- 내용: 세 시조가 쏜 화살이 꽂힌 바위. 작은 돌담 안의 오래된 바위와 꽂힌 화살 세 개, 멀리 옛 탐라 마을.

```
[4-1] File: stories/samsaseok.jpg | 1200x900 | JPG
Prompt: An ancient weathered boulder inside a small square black basalt stone enclosure on a grassy field, three old arrows with feather fletching stuck in and around it, a gentle dawn light; in the far distance an ancient thatched-roof village of the Tamna kingdom and Hallasan's silhouette. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-2] 화북 포구 — 바다에서 건진 돌미륵

- 쓰이는 곳: 이야기 카드
- 내용: 화북 포구의 노을, 60대 어부 윤 동지(갈옷 저고리·바지, 정동벌립, 짚신)가 낚싯줄로 돌미륵을 건져 올림. 사람은 작게.

```
[4-2] File: stories/hwabuk-mireuk.jpg | 1200x900 | JPG
Prompt: A small old Jeju harbor at sunset with a curved black basalt breakwater and a wooden log raft (teu); an old fisherman in his sixties (Yun Dongji) with a gray beard, wearing a reddish-brown galot jacket and trousers, a wide vine-woven jeongdong-beollip hat and straw sandals, pulls up a fishing line from which a small round-faced stone Buddha statue (mireuk) rises from the teal water, glowing softly; the fisherman is small in the frame. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-3] 조천석 — 하늘에 제사한 돌

- 쓰이는 곳: 이야기 카드
- 내용: 불로초를 찾아온 옛 배가 닿은 포구, 바위에 새겨진 글자 자리(글자는 그리지 않음).

```
[4-3] File: stories/jocheonseok.jpg | 1200x900 | JPG
Prompt: An ancient Chinese-style wooden sailing ship anchored at the mouth of a small stream flowing into the sea, a group of travelers in ancient robes seen from behind bowing toward the sky beside a tall standing stone; morning mist; the stone surface is blank (no letters). Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-4] 말머리 — 바다로 들어간 백마

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '용과 백마' 패키지
- 내용: 검은 현무암 해안에서 파도 속으로 뛰어드는 흰 말. 거친 바다, 저녁.

```
[4-4] File: stories/malmeori.jpg | 1200x900 | JPG
Prompt: A majestic white horse leaping from black basalt coastal rocks into rough teal waves at dusk, mane flowing, sea spray, dramatic sky; no rider visible. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-5] 용연 — 비를 부른 굿

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '용과 백마' 패키지 휴대폰 화면
- 내용: 용연 절벽 위, 40대 여자 심방(무당)이 흰 두루마기 위에 남색 쾌자, 붉은 띠, 손에 요령 — 멀리서 작게. 먹구름과 첫 빗방울.

```
[4-5] File: stories/yongyeon.jpg | 1200x900 | JPG
Prompt: A deep emerald-green pool in a narrow gorge between steep black basalt cliffs with pine trees, dark storm clouds gathering and the first heavy raindrops hitting the water; on the cliff top, small and far away, a Jeju female shaman (simbang) in her forties performing a rain ritual, wearing a white long coat (durumagi) under a navy sleeveless kwaeja vest with a red sash, ringing a brass bell (yoryeong), five-colored cloth strips fluttering beside her; a faint dragon shape in the clouds. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-6] 노형 광평당 — 밥 한 그릇의 은혜

- 쓰이는 곳: 이야기 카드
- 내용: 돌담으로 둘러싼 작은 마을 당, 큰 팽나무, 바위 제단 위의 흰 밥 한 그릇.

```
[4-6] File: stories/gwangpyeongdang.jpg | 1200x900 | JPG
Prompt: A small Jeju village shrine (dang): a low black basalt stone wall enclosing a huge old hackberry tree with white and colored paper/cloth strips tied to its branches, a flat stone altar with a single bowl of white rice glowing softly; warm afternoon light, peaceful, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-7] 신촌 강초관물 — 비둘기가 날아간 샘

- 쓰이는 곳: 이야기 카드
- 내용: 들판에서 땅을 판 자리, 비둘기가 날고 샘이 솟음. 갈옷 입은 30~40대 마을 남자 둘이 놀라 물러섬(멀리서).

```
[4-7] File: stories/gangchogwanmul.jpg | 1200x900 | JPG
Prompt: A grassy field near the sea where freshly dug earth has opened: a white dove flies up out of the hole and clear spring water bubbles up; a wooden shovel lies on the grass; two village men in their thirties and forties in reddish-brown galot jackets and trousers with straw sandals step back in surprise, seen from a distance. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-8] 송당리 — 신들의 고향

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 휴대폰 화면
- 내용: 둥근 오름들 사이의 중산간 마을, 돌담 밭, 아주 큰 팽나무 신목. 신들의 고향 같은 따뜻한 분위기.

```
[4-8] File: stories/songdang.jpg | 1200x900 | JPG
Prompt: Rolling green oreum hills of eastern Jeju's mid-mountain area surrounding a quiet village of thatched houses and patchwork fields bordered by black basalt stone walls; in the foreground a gigantic ancient hackberry sacred tree; many tiny warm lights drift from the tree across the landscape toward distant villages; golden hour. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-9] 덕천리 본향당

- 쓰이는 곳: 이야기 카드 · 장소 카드
- 내용: 숲속 돌담 안 신목과 작은 제단. 바깥에서 바라본 고요한 모습(사람 없음).

```
[4-9] File: stories/deokcheon.jpg | 1200x900 | JPG
Prompt: A quiet sacred grove in a Jeju forest seen from outside a low basalt stone wall: an old tree hung with white paper strips and faded colored cloth, a small flat stone altar, dappled sunlight, moss; respectful distant view, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-10] 와흘리 본향당 — 쫓겨난 여신

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 휴대폰 화면
- 내용: 커다란 팽나무 신목 옆 작은 제단. 바람에 흔들리는 물색 천, 이른 아침.

```
[4-10] File: stories/wahul.jpg | 1200x900 | JPG
Prompt: A massive centuries-old hackberry tree with sprawling branches at a Jeju village shrine, colorful cloth strips and white paper hanging from its branches swaying in the wind, beside the trunk a very small separate stone altar; misty early morning, basalt stone wall in the foreground; seen from outside, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-11] 와산리 불돗당 — 아이를 지키는 신

- 쓰이는 곳: 이야기 카드
- 내용: 팽나무 아래 둥근 바위, 바위 앞의 작은 아기 신발과 흰 천.

```
[4-11] File: stories/wasan.jpg | 1200x900 | JPG
Prompt: A round smooth boulder under an old hackberry tree in a small basalt-walled shrine, a pair of tiny straw baby shoes and a folded white cloth placed before the rock as offerings, soft warm light, gentle and protective mood, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-12] 김녕리 궤 — 바다를 건너온 영웅

- 쓰이는 곳: 이야기 카드 · 장소 카드(김녕리 궤 · 김녕리) · 패키지 2곳
- 내용: 해안 현무암 언덕의 얕은 굴(궤), 굴 앞 바다로 이어지는 길, 멀리 해녀들이 물질하는 바다.

```
[4-12] File: stories/gimnyeong-gwe.jpg | 1200x900 | JPG
Prompt: A shallow cave (gwe) in a black basalt lava mound near the coast of Gimnyeong, the cave mouth decorated with a few cloth strips, a path leading down to a turquoise sea where tiny haenyeo divers' orange floats bob on the water; bright clear day, no close-up people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-13] 두럭산 — 보름에만 드러나는 바닷속 산

- 쓰이는 곳: 이야기 카드 · 장소 카드
- 내용: 보름달 아래 썰물에 드러난 바닷속 바위산, 바위 위에 놓인 거대한 빨래.

```
[4-13] File: stories/dureoksan.jpg | 1200x900 | JPG
Prompt: Under a huge full moon, a dark rocky islet emerges from the low-tide sea off the Jeju coast, its flat top shaped like a giant washboard with an enormous white cloth laid over it; a ghostly white horse silhouette stands on the rocks; silver moonlight on the teal water. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-14] 가릿뱅디 — 물을 데려간 흰 개

- 쓰이는 곳: 이야기 카드
- 내용: 마른 개울 바닥을 따라 바다 쪽으로 달려가는 흰 개, 개를 따라 흘러가는 물줄기.

```
[4-14] File: stories/garitbaengdi.jpg | 1200x900 | JPG
Prompt: A white dog running along a dry rocky streambed toward the coast, and a thin ribbon of glowing water following behind the dog like a living stream, the village fields left dry; dusk. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-15] 월정리 — 소와 말을 비는 마불림제

- 쓰이는 곳: 이야기 카드
- 내용: 여름 초원에서 풀을 뜯는 제주 소와 조랑말, 마을 당의 오색 천.

```
[4-15] File: stories/woljeong.jpg | 1200x900 | JPG
Prompt: A summer pasture by the eastern Jeju sea with Jeju black cattle and small Jeju ponies grazing, in the foreground a village shrine tree with colored cloth strips fluttering, a turquoise sea and white sand in the distance; bright midsummer afternoon. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-16] 신천리 — 현씨일월

- 쓰이는 곳: 이야기 카드
- 내용: 연대 위에서 바다를 바라보는 17세 누이의 뒷모습 — 갈옷 저고리와 치마, 한 갈래로 땋은 머리에 붉은 댕기. 위험한 장면 없이.

```
[4-16] File: stories/sincheon-hyeon.jpg | 1200x900 | JPG
Prompt: An old round stone beacon tower (yeondae) on a coastal hill; on top a girl of about seventeen seen from behind, wearing a reddish-brown galot jacket and wrap skirt, her long single braid tied with a red ribbon, looking out at a calm misty sea at dawn where a small sail is on the horizon; melancholic but peaceful, no falling, no danger. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-17] 용궁올레 — 남해용궁의 대문

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '바다의 여신들' 패키지
- 내용: 바닷속 용궁 대문 앞, 40대 해녀 송댁(흰 물적삼·검은 물소중이·흰 물수건, 작은 물안경)이 흰 강아지를 따라 헤엄침.

```
[4-17] File: stories/yonggung-olle.jpg | 1200x900 | JPG
Prompt: Underwater view near the Jeju coast: two tall basalt rocks form a natural gate through which a glowing coral palace of the Dragon King is visible; in front, a haenyeo diver in her forties (Songdaek) in a white cotton mul-jeoksam top, black cotton mulsojungi and white headscarf, with small old-fashioned round diving goggles, swims after a small white puppy leading her back toward the surface light; fish and seaweed. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-18] 수산진성 — 성을 지킨 아이

- 쓰이는 곳: 이야기 카드
- 내용: 옛 돌성벽 위에 핀 들꽃과 작은 바람개비. 아이 모습이나 희생 장면은 그리지 않음.

```
[4-18] File: stories/susan-jinan.jpg | 1200x900 | JPG
Prompt: An old black basalt fortress wall of a Joseon-era coastal garrison at sunrise, wildflowers growing between the stones, a small colorful paper pinwheel stuck in a crack of the wall turning in the breeze; quiet, gentle, hopeful; no people, no sad or violent scene. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-19] 성읍리 — 영주산과 무선돌

- 쓰이는 곳: 이야기 카드
- 내용: 초가집 민속마을 뒤로 솟은 둥근 오름(영주산)과 마주 선 바위.

```
[4-19] File: stories/seongeup.jpg | 1200x900 | JPG
Prompt: A traditional Jeju folk village of thatched-roof houses with rope-tied roofs and basalt walls, behind it a round grassy oreum (Yeongjusan) and, facing it across a field, a tall standing rock, as if a couple turned into a mountain and a stone; autumn silver grass. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-20] 토산리 — 용왕의 딸 일뤠할망

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지
- 내용: 바닷가 숲속 신당을 멀리서 본 모습, 바다에서 올라오는 엷은 안개. 사람 없음.

```
[4-20] File: stories/tosan.jpg | 1200x900 | JPG
Prompt: A distant respectful view of a forested seaside hill in southeastern Jeju where a sacred grove is hidden among evergreen trees, thin mist rising from the sea toward the grove, a faint coral-pink glow from the sea; no people, no close-up of rituals. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-21] 가시리 구석물당 — 중산간 마을의 씨점

- 쓰이는 곳: 이야기 카드
- 내용: 넓은 초원 마을의 작은 당, 돌 위에 흩어진 곡식 씨앗.

```
[4-21] File: stories/gasi.jpg | 1200x900 | JPG
Prompt: A small shrine in the wide grasslands of Gasi-ri, a flat stone with scattered seeds of millet and barley arranged in patterns, a wooden bowl, endless rolling pastures and oreum in the background under a big sky. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-22] 항파두리 장수물 — 장군의 발자국 샘

- 쓰이는 곳: 이야기 카드
- 내용: 항파두리 토성 아래 큰 발자국 샘. 해 질 녘 성벽에서 뛰어내리는 40대 장군 김통정(고려 장수 비늘 갑옷·투구, 붉은 전포) 실루엣.

```
[4-22] File: stories/jangsumul.jpg | 1200x900 | JPG
Prompt: At the foot of an old earthen fortress wall covered with grass (Hangpaduri), a large rock with a giant deep footprint carved into it, clear spring water welling up inside the footprint and overflowing; at dusk the silhouette of General Kim Tong-jeong, a warrior in his forties in Goryeo-dynasty Korean lamellar armor, a helmet and a red battle cloak, leaps from the wall. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-23] 상귀리 황다리궤당 — 남편을 쫓아낸 송씨할망

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지
- 내용: 숲속 바위 아래 얕은 굴 당, 입구의 흰 천. 사람 없음.

```
[4-23] File: stories/hwangdari.jpg | 1200x900 | JPG
Prompt: A shallow rock-shelter shrine under a large mossy boulder in a quiet forest of western Jeju, white cloth strips tied at the entrance, a small stone altar inside, soft green light; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-24] 하가리 쇠 죽은 못

- 쓰이는 곳: 이야기 카드
- 내용: 밭 옆의 잔잔한 연못, 쟁기 하나가 놓인 풍경.

```
[4-24] File: stories/soe-jugeun-mot.jpg | 1200x900 | JPG
Prompt: A calm pond beside a farm field in a western Jeju village, an old wooden plow resting on the bank, lotus leaves on the water, basalt field walls and a lonely atmosphere at dusk; no animals or people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-25] 비양도 — 떠내려오다 멈춘 섬

- 쓰이는 곳: 이야기 카드
- 내용: 떠내려오다 멈추는 섬, 해안 바위에서 팔을 들어 외치는 30대 해녀(물옷·물수건, 옆에 테왁과 망사리).

```
[4-25] File: stories/biyangdo.jpg | 1200x900 | JPG
Prompt: A small round volcanic island drifting across the sea toward the Jeju coast leaving a wake as if moving; on the black rocky shore a haenyeo in her thirties in a white mul-jeoksam, black mulsojungi and white headscarf, a gourd float (tewak) and net bag (mangsari) beside her, raises her arm and shouts, and the island freezes in place; bright morning. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-26] 수원리 영등굿

- 쓰이는 곳: 이야기 카드
- 내용: 이른 봄 한림 포구, 오색 천 대나무와 바다로 띄우는 짚배. 갈옷 입은 마을 사람들과 물옷 입은 해녀들을 작게 뒷모습으로.

```
[4-26] File: stories/suwon-yeongdeung.jpg | 1200x900 | JPG
Prompt: A windy early-spring harbor in Hallim: a tall bamboo pole with five-colored cloth strips streaming, a small straw boat floating out on the waves; small villagers seen from behind facing the sea — older women in reddish-brown galot jackets and skirts with white headscarves, haenyeo in white-and-black mulot, a few men in galot with jeongdong-beollip hats; overcast sky with a break of light. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-27] 고산 수월봉 · 녹고물

- 쓰이는 곳: 이야기 카드
- 내용: 해안 절벽의 지층과 절벽 틈에서 떨어지는 샘물, 절벽 위 약초꽃. 사람이 떨어지는 장면 없이.

```
[4-27] File: stories/suwolbong.jpg | 1200x900 | JPG
Prompt: The layered volcanic tuff sea cliff of Suwolbong on the western tip of Jeju at sunset, a thin spring of water trickling from a crack in the cliff like tears, medicinal wildflowers on the cliff edge, Chagwido islands on the horizon; melancholic and beautiful, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-28] 당산봉 삼반석

- 쓰이는 곳: 이야기 카드
- 내용: 당산봉 비탈의 넓적한 바위 셋, 길에서 돌아보는 20대 선비 윤무순(검은 갓, 흰 도포, 짚신)을 작게.

```
[4-28] File: stories/samban.jpg | 1200x900 | JPG
Prompt: Three wide flat rocks on the grassy slope of a coastal oreum (Dangsanbong), below it the flat green farmland of Gosan and the sea with small islands; a young scholar in his twenties (Yun Musun) wearing a black horsehair gat hat, a white scholar's robe (dopo) and straw sandals looks back at the rocks from the path, small in the frame. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-29] 차귀도 — 돌이 된 막내아들

- 쓰이는 곳: 이야기 카드
- 내용: 노을 속 무인도 차귀도와 홀로 선 바위(장군석).

```
[4-29] File: stories/chagwido.jpg | 1200x900 | JPG
Prompt: The uninhabited island of Chagwido off western Jeju at sunset, a solitary tall rock pillar standing apart in the sea like a lonely son looking toward Hallasan, seabirds, golden-teal sky. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-30] 용수리 절부암

- 쓰이는 곳: 이야기 카드
- 내용: 바닷가 절벽과 그 위의 작은 사당, 돌로 쌓은 방사탑 두 기. 차분한 분위기.

```
[4-30] File: stories/jeolbuam.jpg | 1200x900 | JPG
Prompt: A coastal cliff covered with old trees at Yongsu-ri, a small memorial shrine on top, and two cone-shaped stacked-stone towers (bangsatap) standing by the shore, calm sea at dawn; quiet and dignified, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-31] 서귀본향당 — 바람웃또

- 쓰이는 곳: 이야기 카드
- 내용: 바람 부는 언덕에 꽂힌 화살 한 대, 그 아래 갈라진 세 마을.

```
[4-31] File: stories/seogwi-bonhyang.jpg | 1200x900 | JPG
Prompt: A windy hill above Seogwipo at dusk, a single arrow stuck in the ground with a ribbon fluttering, below it three small villages separated by stone walls and streams, the sea and islands beyond. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-32] 외돌개 — 남편을 기다린 바위

- 쓰이는 곳: 이야기 카드
- 내용: 바다 위에 홀로 솟은 바위기둥 외돌개와 해안 소나무.

```
[4-32] File: stories/oedolgae.jpg | 1200x900 | JPG
Prompt: Oedolgae, a single tall rock pillar standing alone in the sea off Seogwipo, pine trees on the coastal cliff, the rock's top shaped like a woman's head looking out to sea, soft sunset; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-33] 섶섬 · 문필봉

- 쓰이는 곳: 이야기 카드
- 내용: 숲이 우거진 섶섬과 붓 끝처럼 뾰족한 봉우리, 바다 속에서 빛나는 구슬.

```
[4-33] File: stories/seopseom.jpg | 1200x900 | JPG
Prompt: Seopseom, a lush forested island off Bomok, beside it a sharp brush-tip shaped rocky peak, and a glowing pearl shining deep under the clear teal water, a faint sea serpent silhouette circling below; twilight. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-34] 보목 조로궤당 — 일곱 형제를 살린 노인

- 쓰이는 곳: 이야기 카드
- 내용: 해안 바위굴 앞에 놓인 작은 제단, 바다 멀리 일곱 개의 작은 돛.

```
[4-34] File: stories/jorogwe.jpg | 1200x900 | JPG
Prompt: A small sea cave in the black basalt coast of Bomok with a modest stone altar at its entrance, and far out at sea seven small boats with straw sails returning home in the dawn light; no close-up people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-35] 고근산 · 범섬 — 할망이 걸터앉은 산

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '설문대할망의 섬 만들기' 패키지
- 내용: 고근산에 걸터앉아 범섬으로 다리를 뻗은 거대한 설문대할망(60대 할머니, 갈옷 저고리·치마, 짚끈으로 묶은 희끗한 긴 머리)을 구름처럼 희미하게.

```
[4-35] File: stories/gogeunsan.jpg | 1200x900 | JPG
Prompt: A colossal gentle giantess, Seolmundae Halmang (looks like a grandmother in her sixties, smile wrinkles, very long gray-streaked black hair tied with a straw cord, reddish-brown galot jacket and wide galot skirt, barefoot), drawn faint and huge like a cloud, sitting on the round oreum Gogeunsan and stretching her leg toward the sea, her toe touching Beomseom island which has sea caves pierced through it; Seogwipo coast below at golden hour. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-36] 여우물

- 쓰이는 곳: 이야기 카드
- 내용: 달밤 숲길 우물, 수면에는 쪽진 머리에 흰 저고리·남색 치마 입은 젊은 여인, 우물가에는 꼬리가 빛나는 여우.

```
[4-36] File: stories/yeoumul.jpg | 1200x900 | JPG
Prompt: A moonlit forest path near Beophwan with an old stone well; the reflection in the water shows a beautiful young woman with her hair in a low bun, wearing a white jeogori and navy skirt, while a fox with a faintly glowing tail sits on the well's rim; eerie but playful, not scary. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-37] 강정 · 새당

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지
- 내용: 바닷가 마을의 작은 당 터, 날아오르는 꿩 한 마리.

```
[4-37] File: stories/gangjeong.jpg | 1200x900 | JPG
Prompt: A small old shrine site among stone walls in the seaside village of Gangjeong, a pheasant bursting into flight from the bushes, a stream flowing to the sea and the Seogwipo coastline beyond; clear afternoon, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-38] 군산 — 하룻밤에 솟은 산

- 쓰이는 곳: 이야기 카드 · 장소 카드 · '용과 백마' 패키지
- 내용: 밤사이 솟아오르는 군산, 구름 속 용왕 아들의 실루엣, 마을에서 놀라 바라보는 60대 훈장(흰 도포, 탕건과 갓, 흰 수염).

```
[4-38] File: stories/gunsan.jpg | 1200x900 | JPG
Prompt: At night a whole mountain (Gunsan) is rising out of the fields near the coast, rocks and soil lifting up with glowing teal light, a dragon prince's silhouette in the clouds above; from the village a village schoolteacher in his sixties with a white beard, wearing a white scholar's robe, a horsehair tanggeon cap under a black gat hat, watches in awe, small in the frame; dramatic. Old Jeju Island (Korea) clothing reference: galot = everyday work clothes of coarse cotton dyed reddish-brown with unripe persimmon juice (gal-jeoksam jacket, wide galot trousers or wrap skirt); mulot = haenyeo diving clothes (white cotton mul-jeoksam top, black cotton mulsojungi one-piece tied at the side, white cotton headscarf); jeongdong-beollip = wide-brimmed hat woven from vines worn by herders; gajuk-gamtae = leather or fur cap and fur coats of Jeju hunters and herders, leather leg wraps (gajuk-balle); straw sandals (jipsin); a bamboo back-basket (gudeok); women's hair in a low bun with a long hairpin (binyeo), unmarried girls in one long braid with a red ribbon (daenggi). Korean hanbok proportions: short jacket tied with a ribbon (goreum), high-waisted wide skirt. NOT Japanese kimono, NOT hakama, NOT Chinese hanfu. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-39] 화순 유반석 · 무반석

- 쓰이는 곳: 이야기 카드
- 내용: 두 마을 사이에 마주 선 커다란 바위 두 개, 서로 다른 빛의 기운.

```
[4-39] File: stories/yubanseok.jpg | 1200x900 | JPG
Prompt: Two large boulders facing each other across a stream between the east and west parts of Hwasun village, one glowing with a faint teal aura and the other with a faint orange aura as if competing, Sanbangsan in the background. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-40] 마라도 — 해녀를 지키는 할망

- 쓰이는 곳: 이야기 카드 · 장소 카드 · 패키지 2곳
- 내용: 섬 끝 바다와 낮은 풀밭, 물질하는 해녀들의 테왁. 슬픈 이야기 장면은 그리지 않음.

```
[4-40] File: stories/marado.jpg | 1200x900 | JPG
Prompt: Marado, Korea's southernmost small flat grassy island, surrounded by deep blue sea, a small village shrine of stone on the grass and haenyeo divers' orange floats (tewak) on the water near the cliffs, a gentle guardian presence suggested by a soft glow over the sea; bright and peaceful. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-41] 물장오리 — 할망이 잠긴 산정호수

- 쓰이는 곳: 이야기 카드
- 내용: 안개 낀 숲속 산정호수, 수면 위로 희미하게 사라지는 거대한 여신의 머리카락.

```
[4-41] File: stories/muljangori.jpg | 1200x900 | JPG
Prompt: A misty crater lake (Muljangori) deep in the forest of Hallasan, dark still water surrounded by moss and trees, the faint flowing long black hair of a giant goddess sinking and fading into the water, ethereal and solemn. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-42] 산천단 — 한라산신제 제단

- 쓰이는 곳: 이야기 카드
- 내용: 아주 오래된 곰솔 숲 아래 돌 제단, 멀리 눈 덮인 한라산.

```
[4-42] File: stories/sancheondan.jpg | 1200x900 | JPG
Prompt: A stone ritual altar under a grove of enormous ancient black pine trees (gomsol) at the foot of Hallasan, snow-covered Hallasan peak visible in the distance, winter morning light; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

#### [4-43] 흑돼지 식사

- 쓰이는 곳: 장소 카드('돼지고기 금기와 제주 음식' 패키지)
- 내용: 돌담 집 마당의 무쇠 솥과 숯불 위 흑돼지 고기, 따뜻한 저녁 잔치 분위기.

```
[4-43] File: places/heukdwaeji.jpg | 1200x900 | JPG
Prompt: A cozy evening feast in the courtyard of a Jeju stone-walled thatched house: Jeju black pork grilling over charcoal on a black iron plate, side dishes in earthenware bowls on a low wooden table, warm lantern light, steam; no faces in close-up. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly.
Avoid: text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```
