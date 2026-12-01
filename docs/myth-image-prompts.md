# /myth 이미지 생성 프롬프트 (외부 AI 도구용)

> 그림체: **이누야샤 애니메이션 같은 그림체**. 프롬프트에는 작품 이름 대신 그 그림체를 풀어서 적었습니다. 작품 이름을 넣으면 그 작품의 캐릭터(개 귀, 붉은 옷 등)가 섞여 나오거나 도구에서 막히는 경우가 많기 때문입니다.
> 옷은 일본 기모노로 바뀌기 쉬워서, 프롬프트와 네거티브 프롬프트 양쪽에 **제주 전통 옷**을 강조했습니다.

## 사용법

- **Prompt**를 복사해 붙여 넣고, 도구가 비율 설정을 따로 받으면 **비율**을 맞춰 주세요. Midjourney는 끝에 붙은 `--ar` 값을 그대로 쓰면 됩니다.
- 네거티브 프롬프트를 받는 도구(Stable Diffusion 계열 등)에는 **Negative**도 넣어 주세요. Midjourney는 `--no` 뒤에 붙여 씁니다.
- 신 4장은 얼굴이 같은 그림체로 나오도록 **한 장이 마음에 들면 그 이미지를 스타일 참고(레퍼런스)로** 나머지에 쓰는 것을 추천합니다.
- 다 만든 뒤 `web/public/myth/` 에 아래 파일명으로 넣어 주시면 화면에 연결해 드립니다.

## 공통 문구

인물용 스타일:
```
Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain
```
배경용 스타일:
```
Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain
```

## 1. 첫 화면 · 한라산과 설문대할망

- **파일**: `hero.jpg`
- **비율**: 16:9 (2400×1350)
- **내용**: 해 질 녘 한라산과 겹겹의 오름 능선. 뒤 하늘에 거대한 설문대할망(2-1과 같은 옷)이 치마폭의 흙을 한라산 꼭대기에 붓는 모습. 왼쪽 아래는 글자 자리라 어둡고 단순하게.

**Prompt**
```
Epic wide landscape of Jeju Island at dusk: Hallasan volcano in the center-right, layers of rounded oreum hills fading into the distance, dark basalt stone walls in the foreground silhouette. Behind the mountain, filling the right side of the sky, a colossal gentle mother goddess (Seolmundae Halmang) bends down and pours soil from the fold of her huge skirt onto the summit of Hallasan; she wears a reddish-brown persimmon-dyed galot jacket and skirt with a white silk underskirt, long loose black hair; she is rendered paler with atmospheric perspective so she looks behind the island. Sky gradient from deep teal at the top to sunset orange at the horizon, a few small stars. Keep the lower-left 60% x 55% area dark and simple, empty for overlay text. Traditional Korean Jeju attire, NOT Japanese kimono. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:9
```
**Negative**
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```

## 2-1. 설문대할망 — 죽 쑤는 어머니

- **파일**: `god-seolmundae.jpg`
- **비율**: 4:5 (1200×1500)
- **내용**: 한라산 자락의 큰 솥에 오백 아들을 위한 죽을 쑤는 거인 여신. 갈옷 치마(구멍 난), 덜 지어진 흰 명주 속옷, 맨발, 짚 끈으로 묶은 긴 머리.

**Prompt**
```
A giant, warm and humble creator mother goddess of Jeju (Seolmundae Halmang) stirring porridge in an enormous black basalt cauldron on the slope of Hallasan, holding a long wooden paddle, looking down lovingly; huge clouds of steam rise from the cauldron into the night sky. She wears a coarse reddish-brown persimmon-dyed cotton galot jacket and a very large wide skirt with a torn hole, over a white silk underskirt whose hem is unfinished with loose threads; barefoot; very long loose black hair tied at the end with a straw cord. Only the fire under the cauldron glows tangerine orange; faint Hallasan in the background. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```
**Negative**
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```

## 2-2. 고·양·부 삼신인 — 땅에서 솟아남

- **파일**: `god-samseong.jpg`
- **비율**: 4:5 (1200×1500)
- **내용**: 삼성혈 세 구멍에서 빛과 함께 솟아오르는 세 사냥꾼. 고을나(가운데): 검은 털 감태·털 두루마기·활 / 양을나(오른쪽): 갈색 가죽 조끼·행전·창 / 부을나(왼쪽): 흰 털 망토·짚신·그물.

**Prompt**
```
Three proud, rugged founding hunters of the ancient Tamna kingdom rising out of three holes in the earth in a forest clearing at night, beams of warm orange light shooting up from the holes. Center, slightly in front: Go-eulla, the eldest, wearing a black fur leather hat (gamtae) and a knee-length fur coat, holding a bow. Right: Yang-eulla in a brown leather vest and leather leg wraps, holding a spear. Left: Bu-eulla in a white fur cape and straw sandals with a hunting net over his shoulder. Arranged in a triangle, all three facing forward, dark green trees around. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```
**Negative**
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```

## 2-3. 영등할망 — 바람과 씨앗

- **파일**: `god-yeongdeung.jpg`
- **비율**: 4:5 (1200×1500)
- **내용**: 거센 바람·물결 위로 포구에 다가오며 씨앗(빛 알갱이)을 뿌리는 바다의 여신. 해녀 물옷(흰 물적삼+검은 물소중이), 쪽빛 너울, 띠풀 도롱이, 흰 물수건, 허리의 씨앗 주머니. 아래에 작은 테우.

**Prompt**
```
A free-spirited goddess of wind and sea (Yeongdeung Halmang) arriving over stormy waves toward a Jeju harbor at night, scattering glowing orange seeds from her hand into the sea. She wears the traditional Jeju haenyeo diving outfit: a white cotton long-sleeved top and a black cotton sleeveless one-piece (mulsojungi), over it a long sheer indigo veil and her long black hair streaming to the right in the strong wind, a short straw rain cape of dried grass on her shoulders, a white cotton headscarf with tails fluttering, a small straw seed pouch at her waist. Lower third: layered teal waves with white foam curls and a small Jeju log raft (teu) with a straw sail. Moon in the upper left. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```
**Negative**
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```

## 2-4. 백주또 — 신들의 어머니

- **파일**: `god-baekjuddo.jpg`
- **비율**: 4:5 (1200×1500)
- **내용**: 송당 신당의 큰 팽나무 아래 선 기품 있는 여신. 붉은 홍포 관디+남색 쾌자, 오색 띠, 비녀 쪽머리, 요령과 오곡 이삭. 둘레로 흩어지는 작은 빛(자식 신들).

**Prompt**
```
A dignified, graceful mother of gods (Baekjuddo), village guardian goddess of Songdang, standing under a huge old hackberry tree at a Jeju village shrine encircled by a black basalt stone wall, low oreum hills behind. She wears a red wide-sleeved Korean shaman ceremonial robe (hongpo gwandi) under a navy sleeveless long vest (kwaeja), a five-colored sash at the waist, hair in a neat low bun with a long hairpin (binyeo), holding a small brass shaman bell (yoryeong) and a bundle of five-grain stalks. Small warm orange lights scatter outward from around her in all directions (her children becoming village gods). Night. clothing is traditional Korean Jeju Island attire, NOT Japanese kimono or hakama. Dark night mood, main figure centered in the vertical middle band. Japanese TV anime cel-shaded illustration in the look of a feudal-fantasy adventure anime: clean bold ink outlines with varied line weight, flat cel colors with one hard-edged shadow tone, large expressive almond-shaped eyes with sharp eyeliner, glossy black hair drawn in pointed clumps, dramatic wind-swept hair and clothing, hand-painted gouache background art with soft atmospheric gradients, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:5
```
**Negative**
```
text, letters, logo, watermark, signature, existing anime characters, dog ears, red fire-rat robe, katana, Japanese kimono, hakama, Japanese shrine torii, modern clothing, photorealistic, 3D render, extra fingers, deformed hands
```

## 3-1 ★. 제주돌문화공원

- **파일**: `place-stone-park.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
Rows of Jeju dol hareubang stone guardian statues and basalt sculptures on a green lawn, low oreum hill behind, clear day, Jeju Island, Korea, bright daytime anime scenery. Keep the key subject in the central horizontal band (image will also be cropped very wide). Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-2. 한라산 영실 코스

- **파일**: `place-yeongsil.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
Jagged rock pinnacles (Five Hundred Generals rocks) rising above a misty valley on Hallasan, a wooden stair trail in the foreground, pine forest, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-3. 산방산

- **파일**: `place-sanbangsan.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
Sanbangsan, a massive bell-shaped dome mountain in the center, a field of yellow canola flowers in the foreground and blue-teal sea to the side, bright day, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-4. 성산일출봉

- **파일**: `place-seongsan.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
Seongsan Ilchulbong, a crater peak rising from the sea, with the sun rising behind it, teal sea and orange sunrise glow, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-5 ★. 삼성혈

- **파일**: `place-samseonghyeol.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
A quiet forest clearing with three small holes in the ground arranged in a triangle, surrounded by old trees, dappled daylight, Jeju Island, Korea, bright daytime anime scenery. Keep the key subject in the central horizontal band (image will also be cropped very wide). Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-6. 제주목 관아

- **파일**: `place-gwana.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
Gwandeokjeong, a traditional Korean pavilion with a dark tiled roof and red wooden pillars, basalt stone wall, clear blue sky, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-7. 혼인지

- **파일**: `place-honinji.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
A small round pond surrounded by lush grasses and shrubs, the sky reflected in the water, calm morning, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-8 ★. 귀덕 복덕개

- **파일**: `place-gwideok.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
A small Jeju fishing harbor of black basalt rocks and a stone breakwater, one small boat, calm teal sea, Jeju Island, Korea, bright daytime anime scenery. Keep the key subject in the central horizontal band (image will also be cropped very wide). Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-9. 칠머리당

- **파일**: `place-chilmeori.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
A small Korean shamanic shrine on a seaside hill with ropes of five-colored cloth strips fluttering, sea and sky behind, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 3-10. 우도

- **파일**: `place-udo.jpg`
- **비율**: 16:10 (800×500)

**Prompt**
```
View across the sea to Udo, a low flat island with a white lighthouse, white sand beach in the foreground, Jeju Island, Korea, bright daytime anime scenery. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 16:10
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```

## 4. 음력 2월 · 칠머리당 영등굿

- **파일**: `season-yeongdeunggut.jpg`
- **비율**: 4:3 (1200×900)
- **내용**: 이른 봄 흐린 바닷가의 영등굿. 왼쪽에 오색 천 휘날리는 대나무 깃대, 가운데~오른쪽에 바다를 향한 작은 사람들, 오른쪽 아래 바다에 띄우는 짚배. 실제 굿 순서·복장은 재현하지 않고 분위기만.

**Prompt**
```
A Korean seaside shamanic ritual for the wind goddess on an overcast early-spring day in Jeju: on the left a tall bamboo pole with long five-colored cloth strips (red, yellow, blue, green, white) streaming in the wind, in the center-right a small crowd of villagers in simple traditional Korean clothing seen from behind facing the sea, small figures without facial detail, in the lower right a small straw boat being floated out on teal waves. The colored cloth is the only vivid color; mood is hopeful and windy. Traditional Korean, NOT Japanese. Japanese TV anime background art in the look of a feudal-fantasy adventure anime: hand-painted gouache scenery, clean ink outlines on foreground objects, flat cel shading with one hard shadow tone, soft atmospheric gradients in the sky, subtle film grain. color palette: basalt charcoal #1F2430, sea teal #0F766E, deep sea #0B4F4A, oreum green #6B8F5E, sand #FAF7F2, tangerine accent #F26B1D used sparingly. --ar 4:3
```
**Negative**
```
text, letters, logo, watermark, people in foreground, existing anime characters, Japanese torii, Japanese pagoda, modern cars, photorealistic, 3D render
```
