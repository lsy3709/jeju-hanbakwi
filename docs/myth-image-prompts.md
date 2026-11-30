# /myth 이미지 생성 프롬프트 (외부 AI 도구용)

- 구성안(`docs/myth-illustrations.md`)을 그대로 옮긴 프롬프트입니다. 영어가 결과가 안정적이라 영어로 쓰고, 한국어 요약을 붙였습니다.
- **그림체**: 90년대 TV 셀 애니메이션(이누야샤 같은 그림체). 많은 도구가 작품명·작가명을 막거나, 넣으면 그 작품의 캐릭터가 섞여 나옵니다. 그래서 작품명 대신 **그림체의 특징을 글로 풀어** 썼습니다.
- **사용법**: 각 장면 프롬프트 앞에 `[STYLE]`, 뒤에 `[NEGATIVE]`를 붙여 쓰세요. 네거티브 칸이 따로 있는 도구는 그 칸에 넣으면 됩니다. 비율 옵션(`--ar`)은 Midjourney 형식이니, 다른 도구는 크기 설정에서 맞추세요.
- **저장**: 결과물은 아래 파일명 그대로 `web/public/myth/`에 넣어 주세요. 그러면 제가 화면에 연결합니다.
- **일관성**: 마음에 드는 신 그림이 나오면 그 이미지를 **캐릭터 참조**(Midjourney는 `--cref`)로 걸어 두세요. 첫 화면의 설문대할망을 2-1과 같은 얼굴·옷으로 맞출 수 있습니다.

---

## 공통 블록

**[STYLE]**
```
late-1990s Japanese TV anime cel animation style, hand-painted animation cel look, bold black ink outlines with varying line weight, flat cel coloring with a single hard-edged shadow tone, sharp almond-shaped expressive eyes with small highlights, long hair drawn in pointed flowing strands, dramatic wind-blown clothing, simple watercolor-painted background art, slightly muted retro color palette, subtle film grain, traditional Korean Jeju island folklore setting
```

**[NEGATIVE]**
```
photorealistic, 3D render, CGI, chibi, glossy modern anime, text, letters, logo, watermark, signature, frame, animal ears, dog ears, red robe of fire-rat, katana, sword, Japanese kimono, samurai armor, Japanese shrine maiden outfit, Japanese torii, Chinese hanfu, extra fingers, deformed hands
```

> 네거티브에 일본 옷과 소품을 넣은 이유: 이 그림체로 그리면 옷이 일본식으로 바뀌기 쉬워서, 제주 옷을 지키려고 넣었습니다.

---

## 1. 첫 화면 — `hero.jpg` · 16:9 (2400×1350)

> 해 질 녘 한라산과 오름 능선. 뒤 하늘에 거대한 설문대할망이 치마폭의 흙을 한라산 꼭대기에 붓고 있음. 왼쪽 아래는 글자 자리라 어둡고 비워 둠.

```
[STYLE], epic wide landscape at dusk on Jeju island, Hallasan volcano mountain on the center-right, layers of rolling small volcanic hills (oreum) in front fading into haze, darkest hill ridge and a low black basalt stone wall silhouette in the foreground, behind the mountain a colossal gentle giant goddess fills the sky on the right side, translucent and softened by atmospheric haze, she bends down and pours soil from the folded front of her huge reddish-brown persimmon-dyed cotton skirt onto the summit of Hallasan, streams of soil grains falling onto the peak, long loose black hair, plain white silk underskirt with unfinished frayed hem, sky gradient from deep teal at the top to warm orange sunset near the horizon, a few small stars, calm and majestic mood, lower-left area kept dark and empty for text, [NEGATIVE] --ar 16:9
```

## 2. 제주의 신들 — 4장 · 4:5 (1200×1500)

공통: 어두운 밤 톤. 인물은 가운데 세로 띠에 둡니다(휴대폰에서 가로로 잘림).

### 2-1. `god-seolmundae.jpg` — 설문대할망 (죽 쑤는 어머니)

> 갈옷 저고리, 구멍 난 큰 치마, 덜 지어진 흰 명주 속옷, 맨발, 짚 끈으로 묶은 긴 머리. 큰 솥에 죽을 쑤고 김이 밤하늘로 오름. 아궁이 불빛만 주황.

```
[STYLE], full-body portrait of a giant creator goddess of Jeju island, warm, humble and motherly expression, looking down, she wears a simple reddish-brown persimmon-dyed cotton jacket (galot) and an enormous matching wrap skirt with a torn hole near the hem where soil spills out, under it a plain white silk underskirt whose hem is unfinished with loose threads, barefoot, very long loose black hair tied at the ends with straw cord, she stirs a huge black cast-iron cauldron with a long wooden paddle, thick white steam rising from the cauldron and merging into the night sky, orange firelight from the fire pit under the cauldron is the only warm accent, dim silhouette of Hallasan mountain behind, dark navy night background, figure centered vertically and filling 80 percent of the height, [NEGATIVE] --ar 4:5
```

### 2-2. `god-samseong.jpg` — 고·양·부 삼신인

> 삼성혈 세 구멍에서 빛과 함께 솟아오르는 세 사람. 가운데 고을나(검은 털 감태와 두루마기, 활), 오른쪽 양을나(갈색 가죽 조끼와 행전, 창), 왼쪽 부을나(흰 털 망토와 짚신, 사냥 그물).

```
[STYLE], three young male founding demigods of the ancient Tamna kingdom rising out of three holes in the earth, golden-orange light beams shooting up from the holes, proud and determined faces, all three wear primitive leather and fur hunting clothes, CENTER and slightly in front: the eldest wears a black fur leather cap and a knee-length black fur coat and holds a wooden bow, RIGHT: wears a brown leather vest and leather leg wraps and holds a wooden spear, LEFT: wears a white fur cape and straw sandals with a hunting net over his shoulder, the three arranged in a triangle, dark forest clearing with a few old trees around, night, [NEGATIVE] --ar 4:5
```

### 2-3. `god-yeongdeung.jpg` — 영등할망

> 해녀 물옷(흰 물적삼과 검은 물소중이) 위에 쪽빛 너울, 띠풀 도롱이, 흰 물수건. 거센 바람 속에 포구로 오며 씨앗(주황 빛 알갱이)을 바다에 뿌림. 아래에 물결과 작은 테우.

```
[STYLE], the Jeju wind and sea goddess arriving over the ocean in a strong wind, calm confident face, she wears a traditional Jeju woman diver outfit: a white cotton long-sleeved diving blouse (muljeoksam) and a black cotton one-piece diving suit (mulsojungi), over it a long sheer indigo-blue veil cloak streaming far to the right in the wind, a short straw rain cape made of dried grass (doroni) over her shoulders, a white cotton headscarf with tails fluttering, a straw seed pouch at her waist, her outstretched hand scatters glowing orange seeds into the sea, long black hair blowing to the right, white wind streaks across the sky, deep teal waves with white foam curls in the bottom third, a small log raft (teu) with a tiny straw sail, moonlit night sky, figure centered, [NEGATIVE] --ar 4:5
```

### 2-4. `god-baekjuddo.jpg` — 백주또

> 송당 본향신. 붉은 홍포 관디에 남색 쾌자, 오색 띠, 비녀 꽂은 쪽머리, 요령과 오곡 이삭. 큰 팽나무 아래 돌담 두른 신당, 둘레로 작은 빛들이 흩어짐.

```
[STYLE], the noble mother goddess of all village gods of Jeju, dignified, graceful and kind expression, she wears a wide-sleeved crimson ceremonial robe (hongpo gwandi) with a sleeveless navy-blue long vest (kwaeja) over it and a five-colored sash at the waist, black hair in a low chignon with a long hairpin (binyeo), she holds a small brass ritual bell (yoryeong) in one hand and a bundle of five grain stalks in the other, standing under a huge old hackberry tree at a small village shrine surrounded by a black basalt stone wall, many small warm orange lights flying out from around her in all directions, low volcanic hills behind, night, figure centered, [NEGATIVE] --ar 4:5
```

## 3. 신화가 깃든 자리 — 장소 카드 10장 · 16:10 (800×500)

공통: 밝은 낮 톤, 사람 없이 장소만 그립니다. ★ 표시한 장은 휴대폰 미리보기에서 **가운데 가로 띠만** 보이니, 핵심을 화면 가운데 높이에 두세요.

| 파일 | 한국어 요약 | 프롬프트 (앞에 [STYLE], 뒤에 [NEGATIVE] --ar 16:10) |
|---|---|---|
| `place-stone-park.jpg` ★ | 제주돌문화공원: 풀밭에 줄지은 돌하르방, 뒤로 오름 | `daytime anime background art, a row of Jeju stone grandfather statues (dol hareubang) made of black porous basalt standing on a green lawn, gentle green volcanic hills behind, clear sky, main subject in the vertical middle of the frame, no people` |
| `place-yeongsil.jpg` | 한라산 영실: 뾰족 바위들, 나무 계단 길 | `daytime anime background art, Yeongsil valley on Hallasan mountain, many tall pointed rock pillars along the ridge like a crowd of standing warriors, wooden hiking stairs in the foreground, misty pine forest, no people` |
| `place-sanbangsan.jpg` | 산방산: 종 모양 산, 유채꽃밭, 바다 | `daytime anime background art, Sanbangsan, a large bell-shaped volcanic lava dome mountain in the center, bright yellow canola flower field in the foreground, teal sea on the side, no people` |
| `place-seongsan.jpg` | 성산일출봉: 바다의 분화구 봉우리, 해돋이 | `anime background art, Seongsan Ilchulbong tuff cone crater rising from the sea at sunrise, orange sun behind the crater rim, teal sea, no people` |
| `place-samseonghyeol.jpg` ★ | 삼성혈: 숲속 빈터에 세 구멍 | `daytime anime background art, a quiet sacred forest clearing with three small shallow holes in the earth arranged in a triangle, surrounded by old trees and moss, soft sunbeams, main subject in the vertical middle of the frame, no people` |
| `place-gwana.jpg` | 제주목 관아: 기와 누각(관덕정), 돌담 | `daytime anime background art, Gwandeokjeong, a traditional Korean pavilion with dark grey tiled curved roof and red wooden pillars, black basalt stone wall in front, clear blue sky, no people` |
| `place-honinji.jpg` | 혼인지: 수풀에 둘러싸인 작은 연못 | `daytime anime background art, a small calm pond surrounded by reeds and green shrubs, the sky reflected on the water, peaceful, no people` |
| `place-gwideok.jpg` ★ | 귀덕 복덕개: 현무암 포구, 작은 배 | `daytime anime background art, a small traditional Jeju fishing harbor made of black basalt rocks with a stone breakwater, one small wooden fishing boat, calm teal sea, main subject in the vertical middle of the frame, no people` |
| `place-chilmeori.jpg` | 칠머리당: 바닷가 언덕의 작은 당, 오색 천 | `daytime anime background art, a small Korean shamanic shrine on a seaside hill, ropes hung with colorful five-color cloth strips (red, yellow, blue, green, white) fluttering in the wind, sea in the background, no people` |
| `place-udo.jpg` | 우도: 바다 건너 낮은 섬과 하얀 등대 | `daytime anime background art, view across the teal sea to Udo, a low flat green island with a small white lighthouse, white sand beach in the foreground, no people` |

## 4. 음력 2월 한정 — `season-yeongdeunggut.jpg` · 4:3 (1200×900)

> 이른 봄 바닷가 영등굿. 왼쪽에 오색 천 날리는 대나무 깃대, 가운데~오른쪽에 바다를 향한 사람들 6~8명(작게), 오른쪽 아래 바다에 띄우는 짚배. 실제 굿 차림을 그대로 재현하지 않고 분위기만.

```
[STYLE], early spring seaside village ritual on Jeju island to welcome the wind goddess, overcast pale sky, on the left a tall bamboo pole with long five-color cloth streamers (red, yellow, blue, green, white) blowing in strong wind, in the center and right a small group of six to eight villagers in simple traditional Korean clothes seen from behind, facing the sea, small in the frame, at the lower right a small straw boat offering floating on teal waves, black basalt rocks on the shore, atmospheric and reverent mood, [NEGATIVE] --ar 4:3
```
