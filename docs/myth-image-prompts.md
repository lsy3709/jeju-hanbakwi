# 신화 여행 화면 이미지 생성 프롬프트 (외부 AI 도구용)

> 2026-12-01 개정: 이야기 62개 · 신 8명 · 스토리 라인 패키지 5개로 바뀐 지금 화면에 맞췄습니다. 첫 화면 · 기존 신 4명 · 음력 2월 그림은 예전에 고른 프롬프트를 그대로 둡니다.
> 그림체: **이누야샤 애니메이션 같은 그림체**(작품 이름 대신 그림체를 풀어서 적음). 옷·건물은 일본풍으로 바뀌기 쉬워 **제주 전통**을 프롬프트와 네거티브 양쪽에 적었습니다.

## 사용법

- **Prompt** 를 복사해 붙여 넣고, 도구가 비율을 따로 받으면 **비율**을 맞춰 주세요. Midjourney 는 끝의 `--ar` 를 그대로 쓰면 됩니다. 다른 도구는 `--ar …` 부분을 지우세요.
- 네거티브를 받는 도구(Stable Diffusion 계열)는 **Negative** 를, Midjourney 는 `--no` 뒤에 붙여 씁니다. 인물(신) 그림과 풍경 그림의 Negative 가 다릅니다(아래 공통).
- 신 8장은 **한 장이 마음에 들면 그 그림을 스타일 참고(레퍼런스)로** 나머지에 쓰면 얼굴·선이 같은 그림체로 나옵니다. 풍경 그림도 마찬가지입니다.
- 만든 그림은 아래 **파일** 이름 그대로 보내 주세요. 저장 위치는 `web/public/myth/` 아래입니다(예: `stories/samsaseok.jpg` → `web/public/myth/stories/samsaseok.jpg`). 받으면 제가 넣고 화면에 연결합니다.
- 크기: 인물 4:5 = 1200×1500, 이야기·장소 4:3 = 1200×900, 첫 화면 16:9 = 2400×1350, 음력 2월 4:3. JPG, 한 장 400KB 안쪽이면 좋습니다(제가 줄일 수도 있어요).
- **어떤 도구로 만들었는지** 알려 주세요. 카드의 '사진:' 줄에 `AI 생성 그림 (도구 이름)` 으로 적어, 실제 사진으로 오해하지 않게 합니다.

### 알아 둘 점

- **진짜 사진과 섞임**: 이야기 카드 20장은 위키미디어의 진짜 사진입니다. 새 42장을 애니 그림으로 만들면 한 목록 안에 사진과 그림이 섞여 보입니다. 통일하고 싶으면 그 20장도 같은 그림체로 다시 만들 수 있게 말씀해 주세요(프롬프트를 더 드릴게요).
- **살아 있는 신앙의 당**(덕천·와흘·와산·토산·황다리궤당·강정 등)은 굿 장면이나 사람을 그리지 않고, 바깥에서 본 신목·돌담·제단만 그리도록 적었습니다.
- **어두운 이야기**(수산진성 진안할망·신천 현씨일월·수월봉 녹고물·마라도)는 희생·죽음 장면 없이 풍경과 상징으로만 그리도록 적었습니다.
- 실제 장소의 정확한 모습은 아닙니다. 그림의 분위기용이며, 카드에는 'AI 생성 그림'으로 표시합니다.

### 공통 Negative

인물(신) 그림:
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```
풍경·이야기 그림:
```
text, letters, signboard, logo, watermark, signature, existing anime characters, Japanese torii, Japanese pagoda, Japanese kimono, modern cars, tourists with phones, blood, gore, photorealistic, 3D render
```

## 목록 (모두 53장)

| 번호 | 파일 | 쓰이는 곳 |
|---|---|---|
| 1 | `hero.jpg` | 첫 화면 큰 카드 |
| 2-1 | `god-seolmundae.jpg` | 제주의 신들 — 설문대할망 |
| 2-2 | `god-samseong.jpg` | 제주의 신들 — 고·양·부 삼신인 |
| 2-3 | `god-yeongdeung.jpg` | 제주의 신들 — 영등할망 |
| 2-4 | `god-baekjuddo.jpg` | 제주의 신들 — 금백주(백주또) |
| 2-5 | `god-gwenegitdo.jpg` | 제주의 신들 — 궤눼깃도 |
| 2-6 | `god-jacheongbi.jpg` | 제주의 신들 — 자청비 |
| 2-7 | `god-ilrwe.jpg` | 제주의 신들 — 일뤠할망 |
| 2-8 | `god-barameutto.jpg` | 제주의 신들 — 바람웃또·고산국·지산국 |
| 3 | `season-yeongdeunggut.jpg` | 음력 2월 한정 구역 |
| 4-1 | `stories/samsaseok.jpg` | 삼사석 — 도읍을 정한 화살 — 이야기 카드 |
| 4-2 | `stories/hwabuk-mireuk.jpg` | 화북 포구 — 바다에서 건진 돌미륵 — 이야기 카드 |
| 4-3 | `stories/jocheonseok.jpg` | 조천석 — 하늘에 제사한 돌 — 이야기 카드 |
| 4-4 | `stories/malmeori.jpg` | 말머리 — 바다로 들어간 백마 — 이야기 카드 · 장소 카드 · '용과 백마' 패키지 |
| 4-5 | `stories/yongyeon.jpg` | 용연 — 비를 부른 굿 — 이야기 카드 · 장소 카드 · '용과 백마' 패키지 휴대폰 화면 |
| 4-6 | `stories/gwangpyeongdang.jpg` | 노형 광평당 — 밥 한 그릇의 은혜 — 이야기 카드 |
| 4-7 | `stories/gangchogwanmul.jpg` | 신촌 강초관물 — 비둘기가 날아간 샘 — 이야기 카드 |
| 4-8 | `stories/songdang.jpg` | 송당리 — 신들의 고향 — 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 휴대폰 화면 |
| 4-9 | `stories/deokcheon.jpg` | 덕천리 본향당 — 이야기 카드 · 장소 카드 |
| 4-10 | `stories/wahul.jpg` | 와흘리 본향당 — 쫓겨난 여신 — 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 휴대폰 화면 |
| 4-11 | `stories/wasan.jpg` | 와산리 불돗당 — 아이를 지키는 신 — 이야기 카드 |
| 4-12 | `stories/gimnyeong-gwe.jpg` | 김녕리 궤 — 바다를 건너온 영웅 — 이야기 카드 · 장소 카드(김녕리 궤 · 김녕리) · 패키지 2곳 |
| 4-13 | `stories/dureoksan.jpg` | 두럭산 — 보름에만 드러나는 바닷속 산 — 이야기 카드 · 장소 카드 |
| 4-14 | `stories/garitbaengdi.jpg` | 가릿뱅디 — 물을 데려간 흰 개 — 이야기 카드 |
| 4-15 | `stories/woljeong.jpg` | 월정리 — 소와 말을 비는 마불림제 — 이야기 카드 |
| 4-16 | `stories/sincheon-hyeon.jpg` | 신천리 — 현씨일월 — 이야기 카드 |
| 4-17 | `stories/yonggung-olle.jpg` | 용궁올레 — 남해용궁의 대문 — 이야기 카드 · 장소 카드 · '바다의 여신들' 패키지 |
| 4-18 | `stories/susan-jinan.jpg` | 수산진성 — 성을 지킨 아이 — 이야기 카드 |
| 4-19 | `stories/seongeup.jpg` | 성읍리 — 영주산과 무선돌 — 이야기 카드 |
| 4-20 | `stories/tosan.jpg` | 토산리 — 용왕의 딸 일뤠할망 — 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 |
| 4-21 | `stories/gasi.jpg` | 가시리 구석물당 — 중산간 마을의 씨점 — 이야기 카드 |
| 4-22 | `stories/jangsumul.jpg` | 항파두리 장수물 — 장군의 발자국 샘 — 이야기 카드 |
| 4-23 | `stories/hwangdari.jpg` | 상귀리 황다리궤당 — 남편을 쫓아낸 송씨할망 — 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 |
| 4-24 | `stories/soe-jugeun-mot.jpg` | 하가리 쇠 죽은 못 — 이야기 카드 |
| 4-25 | `stories/biyangdo.jpg` | 비양도 — 떠내려오다 멈춘 섬 — 이야기 카드 |
| 4-26 | `stories/suwon-yeongdeung.jpg` | 수원리 영등굿 — 이야기 카드 |
| 4-27 | `stories/suwolbong.jpg` | 고산 수월봉 · 녹고물 — 이야기 카드 |
| 4-28 | `stories/samban.jpg` | 당산봉 삼반석 — 이야기 카드 |
| 4-29 | `stories/chagwido.jpg` | 차귀도 — 돌이 된 막내아들 — 이야기 카드 |
| 4-30 | `stories/jeolbuam.jpg` | 용수리 절부암 — 이야기 카드 |
| 4-31 | `stories/seogwi-bonhyang.jpg` | 서귀본향당 — 바람웃또 — 이야기 카드 |
| 4-32 | `stories/oedolgae.jpg` | 외돌개 — 남편을 기다린 바위 — 이야기 카드 |
| 4-33 | `stories/seopseom.jpg` | 섶섬 · 문필봉 — 이야기 카드 |
| 4-34 | `stories/jorogwe.jpg` | 보목 조로궤당 — 일곱 형제를 살린 노인 — 이야기 카드 |
| 4-35 | `stories/gogeunsan.jpg` | 고근산 · 범섬 — 할망이 걸터앉은 산 — 이야기 카드 · 장소 카드 · '설문대할망의 섬 만들기' 패키지 |
| 4-36 | `stories/yeoumul.jpg` | 여우물 — 이야기 카드 |
| 4-37 | `stories/gangjeong.jpg` | 강정 · 새당 — 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 |
| 4-38 | `stories/gunsan.jpg` | 군산 — 하룻밤에 솟은 산 — 이야기 카드 · 장소 카드 · '용과 백마' 패키지 |
| 4-39 | `stories/yubanseok.jpg` | 화순 유반석 · 무반석 — 이야기 카드 |
| 4-40 | `stories/marado.jpg` | 마라도 — 해녀를 지키는 할망 — 이야기 카드 · 장소 카드 · 패키지 2곳 |
| 4-41 | `stories/muljangori.jpg` | 물장오리 — 할망이 잠긴 산정호수 — 이야기 카드 |
| 4-42 | `stories/sancheondan.jpg` | 산천단 — 한라산신제 제단 — 이야기 카드 |
| 4-43 | `places/heukdwaeji.jpg` | 흑돼지 식사 — 장소 카드('돼지고기 금기와 제주 음식' 패키지) |

이미 진짜 사진이 있어 **새로 만들지 않아도 되는** 장소 카드·패키지 휴대폰 화면:

| 장소 | 그대로 쓸 사진 | 쓰이는 곳 |
|---|---|---|
| 한라산 영실 | `stories/obaek-janggun.jpg` | 장소 카드 · '설문대할망의 섬 만들기' 휴대폰 화면 |
| 산방산 | `stories/sanbangsan.jpg` | 장소 카드 |
| 성산일출봉 | `stories/deunggyeongdol.jpg` | 장소 카드 |
| 우도 | `stories/yeongdeung.jpg` | 장소 카드 · '바다의 여신들' 휴대폰 화면 |
| 용두암 | `stories/yongduam.jpg` | 장소 카드 |

## 1. 첫 화면 · 한라산과 설문대할망

- **파일**: `hero.jpg` · **비율**: 16:9 (2400×1350)
- **내용**: 해 질 녘 한라산과 겹겹의 오름 능선, 뒤 하늘에 치마폭의 흙을 붓는 거대한 설문대할망. 왼쪽 아래는 글자 자리라 어둡고 단순하게.

```
Epic wide landscape of Jeju Island at dusk: Hallasan volcano in the center-right, layers of rounded oreum hills fading into the distance, dark basalt stone walls in the foreground silhouette. Behind the mountain, filling the right side of the sky, a colossal gentle mother goddess (Seolmundae Halmang) bends down and pours soil from the fold of her huge skirt onto the summit of Hallasan; she wears a reddish-brown persimmon-dyed galot jacket and skirt with a white silk underskirt, long loose black hair; she is rendered paler with atmospheric perspective so she looks behind the island. Sky gradient from deep teal at the top to sunset orange at the horizon, a few small stars. Keep the lower-left 60% x 55% area dark and simple, empty for overlay text. Traditional Korean Jeju attire, NOT Japanese kimono. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:9
```

## 2. 제주의 신들 (8장, 4:5)

검정 바탕 구역에 들어가므로 어두운 밤 분위기, 주인공은 가운데 세로 띠에 둡니다(휴대폰에서 양옆이 잘림). 신마다 옷 모양·색이 뚜렷하게 다르게 했습니다.

### 2-1. 설문대할망 — 죽 쑤는 어머니

- **파일**: `god-seolmundae.jpg` · **비율**: 4:5 (1200×1500) · 예전 프롬프트 그대로

```
A giant, warm and humble creator mother goddess of Jeju (Seolmundae Halmang) stirring porridge in an enormous black basalt cauldron on the slope of Hallasan, holding a long wooden paddle, looking down lovingly; huge clouds of steam rise from the cauldron into the night sky. She wears a coarse reddish-brown persimmon-dyed cotton galot jacket and a very large wide skirt with a torn hole, over a white silk underskirt whose hem is unfinished with loose threads; barefoot; very long loose black hair tied at the end with a straw cord. Only the fire under the cauldron glows tangerine orange; faint Hallasan in the background. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-2. 고·양·부 삼신인 — 땅에서 솟아남

- **파일**: `god-samseong.jpg` · **비율**: 4:5 (1200×1500) · 예전 프롬프트 그대로

```
Three proud, rugged founding hunters of the ancient Tamna kingdom rising out of three holes in the earth in a forest clearing at night, beams of warm orange light shooting up from the holes. Center, slightly in front: Go-eulla, the eldest, wearing a black fur leather hat (gamtae) and a knee-length fur coat, holding a bow. Right: Yang-eulla in a brown leather vest and leather leg wraps, holding a spear. Left: Bu-eulla in a white fur cape and straw sandals with a hunting net over his shoulder. Arranged in a triangle, all three facing forward, dark green trees around. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-3. 영등할망 — 바람과 씨앗

- **파일**: `god-yeongdeung.jpg` · **비율**: 4:5 (1200×1500) · 예전 프롬프트 그대로

```
A free-spirited goddess of wind and sea (Yeongdeung Halmang) arriving over stormy waves toward a Jeju harbor at night, scattering glowing orange seeds from her hand into the sea. She wears the traditional Jeju haenyeo diving outfit: a white cotton long-sleeved top and a black cotton sleeveless one-piece (mulsojungi), over it a long sheer indigo veil and her long black hair streaming to the right in the strong wind, a short straw rain cape of dried grass on her shoulders, a white cotton headscarf with tails fluttering, a small straw seed pouch at her waist. Lower third: layered teal waves with white foam curls and a small Jeju log raft (teu) with a straw sail. Moon in the upper left. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-4. 금백주(백주또) — 신들의 어머니

- **파일**: `god-baekjuddo.jpg` · **비율**: 4:5 (1200×1500) · 예전 프롬프트 그대로

```
A dignified, graceful mother of gods (Baekjuddo), village guardian goddess of Songdang, standing under a huge old hackberry tree at a Jeju village shrine encircled by a black basalt stone wall, low oreum hills behind. She wears a red wide-sleeved Korean shaman ceremonial robe (hongpo gwandi) under a navy sleeveless long vest (kwaeja), a five-colored sash at the waist, hair in a neat low bun with a long hairpin (binyeo), holding a small brass shaman bell (yoryeong) and a bundle of five-grain stalks. Small warm orange lights scatter outward from around her in all directions (her children becoming village gods). Night. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-5. 궤눼깃도 — 바다를 건너온 영웅

- **파일**: `god-gwenegitdo.jpg` · **비율**: 4:5 (1200×1500)
- **내용**: 금백주의 여덟째 아들. 무쇠 석함에서 나와 용궁을 거쳐 대장군이 되어 돌아오는 모습. 갑옷 대신 제주 옛 무관 옷(전립·철릭), 손에 쇠 석함의 부서진 사슬.

```
A young wandering hero of Jeju (Gwenegitdo), the eighth son of the mother goddess, returning from the Dragon King's undersea palace as a great general: he steps out of a broken black iron chest on a dark basalt shore at night, broken chain in one hand, sea water and glowing teal sea-light swirling behind him. He wears a Joseon-era Korean military official outfit: a black felt round-brimmed hat with a red tassel (jeollip), a dark navy long robe with pleated skirt (cheollik), a red sash, leather boots; confident gaze. Behind him a low dark sea cave (gwe) in black basalt. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-6. 자청비 — 농사의 여신

- **파일**: `god-jacheongbi.jpg` · **비율**: 4:5 (1200×1500)
- **내용**: 남장하고 공부하던 당찬 여신. 한 손에 서천꽃밭의 꽃, 한 손에 오곡 씨앗. 남색 도포를 걸친 위로 풀어진 긴 머리, 발밑에 노란 보리밭.

```
A brave, clever goddess of agriculture (Jacheongbi) standing in a golden barley field under a starry night sky: she wears a scholar's navy-blue Korean long robe (dopo) loosely over a white hanbok, the black horsehair scholar hat slipping off her head to reveal long black hair blowing in the wind (she had disguised herself as a man to study). In one hand a glowing magical flower from the western flower garden, in the other a cupped handful of five grains glowing tangerine. Soft fireflies of light rise from the field. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-7. 일뤠할망 — 아이를 지키는 용왕의 딸

- **파일**: `god-ilrwe.jpg` · **비율**: 4:5 (1200×1500)
- **내용**: 용왕의 딸, 아이의 병을 고치는 신. 물빛 비단 저고리와 흰 치마, 머리에 산호 장식. 품에 잠든 아기, 둘레에 일곱 아이의 작은 빛.

```
A gentle, sorrowful yet strong daughter of the Dragon King (Ilrwe Halmang), a goddess who heals sick children: she sits on a basalt rock by a quiet seashore at night holding a sleeping baby wrapped in white cloth. She wears a pale sea-green silk jeogori jacket and a long white skirt, a small coral ornament in her low bun, a string of tiny pearls. Seven small warm orange lights float around her like children's spirits. Calm teal sea and a faint island (Marado) on the horizon. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

### 2-8. 바람웃또·고산국·지산국 — 서귀포 세 마을의 신

- **파일**: `god-barameutto.jpg` · **비율**: 4:5 (1200×1500)
- **내용**: 바람의 신 바람웃또를 가운데 두고, 활을 든 언니 고산국(붉은 옷)과 겁먹은 동생 지산국(분홍 옷)이 갈라서는 장면. 화살이 꽂힌 땅 위로 세 마을 불빛.

```
Three village gods of Seogwipo in a dramatic love-triangle scene on a windy hill at night: center, Baram-utto, the wind god, a handsome man in a sky-blue Korean robe with wind swirling around his sleeves, looking torn; left, the elder sister Gosanguk, fierce and proud, in a deep red jeogori and long skirt, drawing a bow with an arrow aimed at the ground; right, the younger sister Jisanguk in a pale pink hanbok, hiding behind the wind god. An arrow is stuck in the ground dividing the hill, and three clusters of tiny village lights glow below. Strong wind, dramatic composition. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```

## 3. 음력 2월 · 영등굿

- **파일**: `season-yeongdeunggut.jpg` · **비율**: 4:3 (1200×900) · 예전 프롬프트 그대로

```
A Korean seaside shamanic ritual for the wind goddess on an overcast early-spring day in Jeju: on the left a tall bamboo pole with long five-colored cloth strips (red, yellow, blue, green, white) streaming in the wind, in the center-right a small crowd of villagers in simple traditional Korean clothing seen from behind facing the sea, small figures without facial detail, in the lower right a small straw boat being floated out on teal waves. The colored cloth is the only vivid color; mood is hopeful and windy. Traditional Korean, NOT Japanese. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

## 4. 장소 · 이야기 그림 (43장, 4:3)

이야기 카드 맨 위 그림입니다. 같은 장소가 패키지의 장소 카드·휴대폰 화면에도 나오면 이 그림 한 장을 같이 씁니다('쓰이는 곳' 참고). 풍경 위주, 사람은 작게·뒷모습으로.

### 4-1. 삼사석 — 도읍을 정한 화살

- **파일**: `stories/samsaseok.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 세 시조가 쏜 화살이 꽂힌 바위. 작은 돌담 안의 오래된 바위와 꽂힌 화살 세 개, 멀리 옛 탐라 마을.

```
An ancient weathered boulder inside a small square black basalt stone enclosure on a grassy field, three old arrows with feather fletching stuck in and around it, a gentle dawn light; in the far distance an ancient thatched-roof village of the Tamna kingdom and Hallasan's silhouette. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-2. 화북 포구 — 바다에서 건진 돌미륵

- **파일**: `stories/hwabuk-mireuk.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 작은 포구에서 낚싯줄에 걸려 올라온 돌미륵. 돌담 방파제, 테우, 노을.

```
A small old Jeju harbor at sunset with a curved black basalt breakwater and a wooden log raft (teu); an old fisherman in white traditional clothes pulls up a fishing line and a small round-faced stone Buddha statue (mireuk) is rising from the teal water, glowing softly; the fisherman is small in the frame, no facial detail. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-3. 조천석 — 하늘에 제사한 돌

- **파일**: `stories/jocheonseok.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 불로초를 찾아온 옛 배가 닿은 포구, 바위에 새겨진 글자 자리(글자는 그리지 않음).

```
An ancient Chinese-style wooden sailing ship anchored at the mouth of a small stream flowing into the sea, a group of travelers in ancient robes seen from behind bowing toward the sky beside a tall standing stone; morning mist; the stone surface is blank (no letters). Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-4. 말머리 — 바다로 들어간 백마

- **파일**: `stories/malmeori.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '용과 백마' 패키지
- **내용**: 검은 현무암 해안에서 파도 속으로 뛰어드는 흰 말. 거친 바다, 저녁.

```
A majestic white horse leaping from black basalt coastal rocks into rough teal waves at dusk, mane flowing, sea spray, dramatic sky; no rider visible. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-5. 용연 — 비를 부른 굿

- **파일**: `stories/yongyeon.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '용과 백마' 패키지 휴대폰 화면
- **내용**: 가파른 현무암 절벽 사이의 짙은 초록 물웅덩이, 비가 쏟아지기 시작하는 하늘, 절벽 위 오색 천.

```
A deep emerald-green pool in a narrow gorge between steep black basalt cliffs covered with pine trees, dark storm clouds gathering and the first heavy raindrops hitting the water surface, on the cliff top a small figure of a shaman seen from far away with five-colored cloth strips fluttering; a faint dragon shape in the clouds. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-6. 노형 광평당 — 밥 한 그릇의 은혜

- **파일**: `stories/gwangpyeongdang.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 돌담으로 둘러싼 작은 마을 당, 큰 팽나무, 바위 제단 위의 흰 밥 한 그릇.

```
A small Jeju village shrine (dang): a low black basalt stone wall enclosing a huge old hackberry tree with white and colored paper/cloth strips tied to its branches, a flat stone altar with a single bowl of white rice glowing softly; warm afternoon light, peaceful, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-7. 신촌 강초관물 — 비둘기가 날아간 샘

- **파일**: `stories/gangchogwanmul.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 들판에서 땅을 파던 자리에서 비둘기가 날아오르고 맑은 샘이 솟는 장면.

```
A grassy field near the sea where freshly dug earth has opened: a white dove flies up out of the hole toward the sky and clear spring water bubbles up from the ground; a shovel lies on the grass, two small figures in traditional clothes stepping back in surprise, seen from a distance. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-8. 송당리 — 신들의 고향

- **파일**: `stories/songdang.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지 휴대폰 화면
- **내용**: 둥근 오름들 사이의 중산간 마을, 돌담 밭, 아주 큰 팽나무 신목. 신들의 고향 같은 따뜻한 분위기.

```
Rolling green oreum hills of eastern Jeju's mid-mountain area surrounding a quiet village of thatched houses and patchwork fields bordered by black basalt stone walls; in the foreground a gigantic ancient hackberry sacred tree; many tiny warm lights drift from the tree across the landscape toward distant villages; golden hour. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-9. 덕천리 본향당

- **파일**: `stories/deokcheon.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드
- **내용**: 숲속 돌담 안 신목과 작은 제단. 바깥에서 바라본 고요한 모습(사람 없음).

```
A quiet sacred grove in a Jeju forest seen from outside a low basalt stone wall: an old tree hung with white paper strips and faded colored cloth, a small flat stone altar, dappled sunlight, moss; respectful distant view, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-10. 와흘리 본향당 — 쫓겨난 여신

- **파일**: `stories/wahul.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지 휴대폰 화면
- **내용**: 커다란 팽나무 신목 옆 작은 제단. 바람에 흔들리는 물색 천, 이른 아침.

```
A massive centuries-old hackberry tree with sprawling branches at a Jeju village shrine, colorful cloth strips and white paper hanging from its branches swaying in the wind, beside the trunk a very small separate stone altar; misty early morning, basalt stone wall in the foreground; seen from outside, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-11. 와산리 불돗당 — 아이를 지키는 신

- **파일**: `stories/wasan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 팽나무 아래 둥근 바위, 바위 앞의 작은 아기 신발과 흰 천.

```
A round smooth boulder under an old hackberry tree in a small basalt-walled shrine, a pair of tiny straw baby shoes and a folded white cloth placed before the rock as offerings, soft warm light, gentle and protective mood, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-12. 김녕리 궤 — 바다를 건너온 영웅

- **파일**: `stories/gimnyeong-gwe.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드(김녕리 궤 · 김녕리) · 패키지 2곳
- **내용**: 해안 현무암 언덕의 얕은 굴(궤), 굴 앞 바다로 이어지는 길, 멀리 해녀들이 물질하는 바다.

```
A shallow cave (gwe) in a black basalt lava mound near the coast of Gimnyeong, the cave mouth decorated with a few cloth strips, a path leading down to a turquoise sea where tiny haenyeo divers' orange floats bob on the water; bright clear day, no close-up people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-13. 두럭산 — 보름에만 드러나는 바닷속 산

- **파일**: `stories/dureoksan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드
- **내용**: 보름달 아래 썰물에 드러난 바닷속 바위산, 바위 위에 놓인 거대한 빨래.

```
Under a huge full moon, a dark rocky islet emerges from the low-tide sea off the Jeju coast, its flat top shaped like a giant washboard with an enormous white cloth laid over it; a ghostly white horse silhouette stands on the rocks; silver moonlight on the teal water. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-14. 가릿뱅디 — 물을 데려간 흰 개

- **파일**: `stories/garitbaengdi.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 마른 개울 바닥을 따라 바다 쪽으로 달려가는 흰 개, 개를 따라 흘러가는 물줄기.

```
A white dog running along a dry rocky streambed toward the coast, and a thin ribbon of glowing water following behind the dog like a living stream, the village fields left dry; dusk. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-15. 월정리 — 소와 말을 비는 마불림제

- **파일**: `stories/woljeong.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 여름 초원에서 풀을 뜯는 제주 소와 조랑말, 마을 당의 오색 천.

```
A summer pasture by the eastern Jeju sea with Jeju black cattle and small Jeju ponies grazing, in the foreground a village shrine tree with colored cloth strips fluttering, a turquoise sea and white sand in the distance; bright midsummer afternoon. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-16. 신천리 — 현씨일월

- **파일**: `stories/sincheon-hyeon.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 바닷가 돌로 쌓은 연대(봉수대) 위에 바다를 바라보는 여인의 뒷모습. 슬프지만 담담하게, 위험한 장면 없이.

```
An old round stone beacon tower (yeondae) on a coastal hill, a young woman in a white hanbok standing on top seen from behind looking out at a calm misty sea at dawn, small distant sail on the horizon; melancholic but peaceful, no falling, no danger shown. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-17. 용궁올레 — 남해용궁의 대문

- **파일**: `stories/yonggung-olle.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '바다의 여신들' 패키지
- **내용**: 바닷속 바위 사이로 열린 용궁 대문, 그 앞의 해녀와 강아지.

```
Underwater view near the Jeju coast: two tall basalt rocks form a natural gate, through which a glowing coral palace of the Dragon King is visible; in front a haenyeo diver in a white top and black diving suit swims after a small white puppy that leads her back toward the surface light; fish and seaweed. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-18. 수산진성 — 성을 지킨 아이

- **파일**: `stories/susan-jinan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 옛 돌성벽 위에 핀 들꽃과 작은 바람개비. 아이 모습이나 희생 장면은 그리지 않음.

```
An old black basalt fortress wall of a Joseon-era coastal garrison at sunrise, wildflowers growing between the stones, a small colorful paper pinwheel stuck in a crack of the wall turning in the breeze; quiet, gentle, hopeful; no people, no sad or violent scene. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-19. 성읍리 — 영주산과 무선돌

- **파일**: `stories/seongeup.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 초가집 민속마을 뒤로 솟은 둥근 오름(영주산)과 마주 선 바위.

```
A traditional Jeju folk village of thatched-roof houses with rope-tied roofs and basalt walls, behind it a round grassy oreum (Yeongjusan) and, facing it across a field, a tall standing rock, as if a couple turned into a mountain and a stone; autumn silver grass. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-20. 토산리 — 용왕의 딸 일뤠할망

- **파일**: `stories/tosan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '송당 신들의 가계도' 패키지
- **내용**: 바닷가 숲속 신당을 멀리서 본 모습, 바다에서 올라오는 엷은 안개. 사람 없음.

```
A distant respectful view of a forested seaside hill in southeastern Jeju where a sacred grove is hidden among evergreen trees, thin mist rising from the sea toward the grove, a faint coral-pink glow from the sea; no people, no close-up of rituals. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-21. 가시리 구석물당 — 중산간 마을의 씨점

- **파일**: `stories/gasi.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 넓은 초원 마을의 작은 당, 돌 위에 흩어진 곡식 씨앗.

```
A small shrine in the wide grasslands of Gasi-ri, a flat stone with scattered seeds of millet and barley arranged in patterns, a wooden bowl, endless rolling pastures and oreum in the background under a big sky. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-22. 항파두리 장수물 — 장군의 발자국 샘

- **파일**: `stories/jangsumul.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 토성 아래 바위에 깊이 팬 커다란 발자국, 그 안에서 솟는 맑은 샘.

```
At the foot of an old earthen fortress wall covered with grass (Hangpaduri), a large rock with a giant deep footprint carved into it, clear spring water welling up inside the footprint and overflowing; distant armored general silhouette leaping from the wall at dusk. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-23. 상귀리 황다리궤당 — 남편을 쫓아낸 송씨할망

- **파일**: `stories/hwangdari.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지
- **내용**: 숲속 바위 아래 얕은 굴 당, 입구의 흰 천. 사람 없음.

```
A shallow rock-shelter shrine under a large mossy boulder in a quiet forest of western Jeju, white cloth strips tied at the entrance, a small stone altar inside, soft green light; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-24. 하가리 쇠 죽은 못

- **파일**: `stories/soe-jugeun-mot.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 밭 옆의 잔잔한 연못, 쟁기 하나가 놓인 풍경.

```
A calm pond beside a farm field in a western Jeju village, an old wooden plow resting on the bank, lotus leaves on the water, basalt field walls and a lonely atmosphere at dusk; no animals or people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-25. 비양도 — 떠내려오다 멈춘 섬

- **파일**: `stories/biyangdo.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 바다 위를 떠내려오다 멈춘 둥근 섬, 해안에서 손을 뻗어 외치는 해녀.

```
A small round volcanic island floating across the sea toward the Jeju coast, leaving a wake in the water as if moving, and on the black rocky shore a haenyeo in a white diving top raising her arm and shouting, the island freezing in place; bright morning. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-26. 수원리 영등굿

- **파일**: `stories/suwon-yeongdeung.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 음력 2월 바닷가 포구, 오색 천이 달린 대나무와 바다로 띄우는 짚배(사람은 작게, 뒷모습).

```
A windy early-spring harbor in Hallim: a tall bamboo pole with five-colored cloth strips streaming, a small straw boat floating out on the waves, a few villagers seen small from behind facing the sea; overcast sky with a break of light. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-27. 고산 수월봉 · 녹고물

- **파일**: `stories/suwolbong.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 해안 절벽의 지층과 절벽 틈에서 떨어지는 샘물, 절벽 위 약초꽃. 사람이 떨어지는 장면 없이.

```
The layered volcanic tuff sea cliff of Suwolbong on the western tip of Jeju at sunset, a thin spring of water trickling from a crack in the cliff like tears, medicinal wildflowers on the cliff edge, Chagwido islands on the horizon; melancholic and beautiful, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-28. 당산봉 삼반석

- **파일**: `stories/samban.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 오름 비탈의 넓적한 바위 세 개, 아래로 펼쳐진 고산 들판과 바다.

```
Three wide flat rocks on the grassy slope of a coastal oreum (Dangsanbong), below it the flat green farmland of Gosan and the sea with small islands; a young scholar in a traditional hat looks back at the rocks from the path, small in the frame. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-29. 차귀도 — 돌이 된 막내아들

- **파일**: `stories/chagwido.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 노을 속 무인도 차귀도와 홀로 선 바위(장군석).

```
The uninhabited island of Chagwido off western Jeju at sunset, a solitary tall rock pillar standing apart in the sea like a lonely son looking toward Hallasan, seabirds, golden-teal sky. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-30. 용수리 절부암

- **파일**: `stories/jeolbuam.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 바닷가 절벽과 그 위의 작은 사당, 돌로 쌓은 방사탑 두 기. 차분한 분위기.

```
A coastal cliff covered with old trees at Yongsu-ri, a small memorial shrine on top, and two cone-shaped stacked-stone towers (bangsatap) standing by the shore, calm sea at dawn; quiet and dignified, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-31. 서귀본향당 — 바람웃또

- **파일**: `stories/seogwi-bonhyang.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 바람 부는 언덕에 꽂힌 화살 한 대, 그 아래 갈라진 세 마을.

```
A windy hill above Seogwipo at dusk, a single arrow stuck in the ground with a ribbon fluttering, below it three small villages separated by stone walls and streams, the sea and islands beyond. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-32. 외돌개 — 남편을 기다린 바위

- **파일**: `stories/oedolgae.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 바다 위에 홀로 솟은 바위기둥 외돌개와 해안 소나무.

```
Oedolgae, a single tall rock pillar standing alone in the sea off Seogwipo, pine trees on the coastal cliff, the rock's top shaped like a woman's head looking out to sea, soft sunset; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-33. 섶섬 · 문필봉

- **파일**: `stories/seopseom.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 숲이 우거진 섶섬과 붓 끝처럼 뾰족한 봉우리, 바다 속에서 빛나는 구슬.

```
Seopseom, a lush forested island off Bomok, beside it a sharp brush-tip shaped rocky peak, and a glowing pearl shining deep under the clear teal water, a faint sea serpent silhouette circling below; twilight. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-34. 보목 조로궤당 — 일곱 형제를 살린 노인

- **파일**: `stories/jorogwe.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 해안 바위굴 앞에 놓인 작은 제단, 바다 멀리 일곱 개의 작은 돛.

```
A small sea cave in the black basalt coast of Bomok with a modest stone altar at its entrance, and far out at sea seven small boats with straw sails returning home in the dawn light; no close-up people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-35. 고근산 · 범섬 — 할망이 걸터앉은 산

- **파일**: `stories/gogeunsan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '설문대할망의 섬 만들기' 패키지
- **내용**: 고근산 위에 걸터앉아 바다로 다리를 뻗은 거대한 설문대할망(희미하게), 발끝 아래 구멍 뚫린 범섬.

```
A colossal gentle giantess (Seolmundae Halmang, reddish-brown galot clothes, long black hair) drawn faint and huge like a cloud, sitting on the round oreum Gogeunsan and stretching her leg toward the sea, her toe touching Beomseom island which has sea caves pierced through it; Seogwipo coast below at golden hour. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-36. 여우물

- **파일**: `stories/yeoumul.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 달밤 숲길의 우물, 수면에 비친 여인의 그림자와 진짜 모습인 여우.

```
A moonlit forest path near Beophwan with an old stone well, the reflection in the water shows a beautiful woman in hanbok while a fox with a faintly glowing tail sits on the well's rim; eerie but playful, not scary. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-37. 강정 · 새당

- **파일**: `stories/gangjeong.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '돼지고기 금기와 제주 음식' 패키지
- **내용**: 바닷가 마을의 작은 당 터, 날아오르는 꿩 한 마리.

```
A small old shrine site among stone walls in the seaside village of Gangjeong, a pheasant bursting into flight from the bushes, a stream flowing to the sea and the Seogwipo coastline beyond; clear afternoon, no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-38. 군산 — 하룻밤에 솟은 산

- **파일**: `stories/gunsan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · '용과 백마' 패키지
- **내용**: 밤사이 바다 쪽에서 솟아오르는 산, 마을에서 놀라 바라보는 훈장.

```
At night a whole mountain (Gunsan) is rising out of the fields near the coast, rocks and soil lifting up with glowing teal light, a dragon prince's silhouette in the clouds above, and a small old village teacher in a white robe and black hat watching in awe from the village; dramatic. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-39. 화순 유반석 · 무반석

- **파일**: `stories/yubanseok.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 두 마을 사이에 마주 선 커다란 바위 두 개, 서로 다른 빛의 기운.

```
Two large boulders facing each other across a stream between the east and west parts of Hwasun village, one glowing with a faint teal aura and the other with a faint orange aura as if competing, Sanbangsan in the background. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-40. 마라도 — 해녀를 지키는 할망

- **파일**: `stories/marado.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드 · 장소 카드 · 패키지 2곳
- **내용**: 섬 끝 바다와 낮은 풀밭, 물질하는 해녀들의 테왁. 슬픈 이야기 장면은 그리지 않음.

```
Marado, Korea's southernmost small flat grassy island, surrounded by deep blue sea, a small village shrine of stone on the grass and haenyeo divers' orange floats (tewak) on the water near the cliffs, a gentle guardian presence suggested by a soft glow over the sea; bright and peaceful. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-41. 물장오리 — 할망이 잠긴 산정호수

- **파일**: `stories/muljangori.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 안개 낀 숲속 산정호수, 수면 위로 희미하게 사라지는 거대한 여신의 머리카락.

```
A misty crater lake (Muljangori) deep in the forest of Hallasan, dark still water surrounded by moss and trees, the faint flowing long black hair of a giant goddess sinking and fading into the water, ethereal and solemn. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-42. 산천단 — 한라산신제 제단

- **파일**: `stories/sancheondan.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 이야기 카드
- **내용**: 아주 오래된 곰솔 숲 아래 돌 제단, 멀리 눈 덮인 한라산.

```
A stone ritual altar under a grove of enormous ancient black pine trees (gomsol) at the foot of Hallasan, snow-covered Hallasan peak visible in the distance, winter morning light; no people. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```

### 4-43. 흑돼지 식사

- **파일**: `places/heukdwaeji.jpg` · **비율**: 4:3 (1200×900)
- **쓰이는 곳**: 장소 카드('돼지고기 금기와 제주 음식' 패키지)
- **내용**: 돌담 집 마당의 무쇠 솥과 숯불 위 흑돼지 고기, 따뜻한 저녁 잔치 분위기.

```
A cozy evening feast in the courtyard of a Jeju stone-walled thatched house: Jeju black pork grilling over charcoal on a black iron plate, side dishes in earthenware bowls on a low wooden table, warm lantern light, steam; no faces in close-up. Traditional Korean Jeju Island setting and clothing, NOT Japanese kimono, NOT Japanese shrine or torii. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```
