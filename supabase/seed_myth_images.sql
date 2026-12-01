-- seed_myth_images.sql — 이야기 그림(외부 AI 도구로 만든 그림)을 이야기에 연결합니다.
-- seed_myth_research.sql 다음에 실행합니다. 여러 번 실행해도 안전합니다(같은 값으로 덮어씀).
-- 그림 파일은 web/public/myth/stories/<id>.jpg 에 있고, 프롬프트는 docs/myth-image-prompts.md 입니다.
-- 진짜 사진으로 오해하지 않도록 저작자 칸에 "AI 생성 그림"이라고 적고, 라이선스·원본 주소는 비워 둡니다.

update public.myth_stories set image_url = '/myth/stories/samsaseok.jpg', image_alt = '삼사석 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'samsaseok';
update public.myth_stories set image_url = '/myth/stories/hwabuk-mireuk.jpg', image_alt = '화북 포구 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'hwabuk-mireuk';
update public.myth_stories set image_url = '/myth/stories/jocheonseok.jpg', image_alt = '조천석(산지천 입구) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'jocheonseok';
update public.myth_stories set image_url = '/myth/stories/malmeori.jpg', image_alt = '말머리(용담동) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'malmeori';
update public.myth_stories set image_url = '/myth/stories/yongyeon.jpg', image_alt = '용연(용담동) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'yongyeon';
update public.myth_stories set image_url = '/myth/stories/gwangpyeongdang.jpg', image_alt = '노형동 광평당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gwangpyeongdang';
update public.myth_stories set image_url = '/myth/stories/gangchogwanmul.jpg', image_alt = '신촌리 강초관물(조천) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gangchogwanmul';
update public.myth_stories set image_url = '/myth/stories/songdang.jpg', image_alt = '송당리 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'songdang';
update public.myth_stories set image_url = '/myth/stories/deokcheon.jpg', image_alt = '덕천리 본향당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'deokcheon';
update public.myth_stories set image_url = '/myth/stories/wahul.jpg', image_alt = '와흘리 본향당(조천) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'wahul';
update public.myth_stories set image_url = '/myth/stories/wasan.jpg', image_alt = '와산리 불돗당(조천) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'wasan';
update public.myth_stories set image_url = '/myth/stories/gimnyeong-gwe.jpg', image_alt = '김녕리 궤 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gimnyeong-gwe';
update public.myth_stories set image_url = '/myth/stories/dureoksan.jpg', image_alt = '두럭산(김녕 앞바다) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'dureoksan';
update public.myth_stories set image_url = '/myth/stories/garitbaengdi.jpg', image_alt = '가릿뱅디(구좌) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'garitbaengdi';
update public.myth_stories set image_url = '/myth/stories/woljeong.jpg', image_alt = '월정리 본향당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'woljeong';
update public.myth_stories set image_url = '/myth/stories/sincheon-hyeon.jpg', image_alt = '신천리 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'sincheon-hyeon';
update public.myth_stories set image_url = '/myth/stories/yonggung-olle.jpg', image_alt = '용궁올레(신천·신풍) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'yonggung-olle';
update public.myth_stories set image_url = '/myth/stories/susan-jinan.jpg', image_alt = '수산리 수산진성 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'susan-jinan';
update public.myth_stories set image_url = '/myth/stories/seongeup.jpg', image_alt = '성읍리 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'seongeup';
update public.myth_stories set image_url = '/myth/stories/tosan.jpg', image_alt = '토산리 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'tosan';
update public.myth_stories set image_url = '/myth/stories/gasi.jpg', image_alt = '가시리 구석물당(표선) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gasi';
update public.myth_stories set image_url = '/myth/stories/jangsumul.jpg', image_alt = '항파두리 장수물(애월 고성리) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'jangsumul';
update public.myth_stories set image_url = '/myth/stories/hwangdari.jpg', image_alt = '상귀리 황다리궤당(애월) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'hwangdari';
update public.myth_stories set image_url = '/myth/stories/soe-jugeun-mot.jpg', image_alt = '하가리 쇠 죽은 못(애월) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'soe-jugeun-mot';
update public.myth_stories set image_url = '/myth/stories/biyangdo.jpg', image_alt = '비양도(한림) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'biyangdo';
update public.myth_stories set image_url = '/myth/stories/suwon-yeongdeung.jpg', image_alt = '수원리(한림) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'suwon-yeongdeung';
update public.myth_stories set image_url = '/myth/stories/suwolbong.jpg', image_alt = '고산리 수월봉 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'suwolbong';
update public.myth_stories set image_url = '/myth/stories/samban.jpg', image_alt = '당산봉 삼반석(고산) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'samban';
update public.myth_stories set image_url = '/myth/stories/chagwido.jpg', image_alt = '차귀도 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'chagwido';
update public.myth_stories set image_url = '/myth/stories/jeolbuam.jpg', image_alt = '용수리 절부암 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'jeolbuam';
update public.myth_stories set image_url = '/myth/stories/seogwi-bonhyang.jpg', image_alt = '서귀본향당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'seogwi-bonhyang';
update public.myth_stories set image_url = '/myth/stories/oedolgae.jpg', image_alt = '외돌개 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'oedolgae';
update public.myth_stories set image_url = '/myth/stories/seopseom.jpg', image_alt = '섶섬·문필봉(보목동) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'seopseom';
update public.myth_stories set image_url = '/myth/stories/jorogwe.jpg', image_alt = '보목리 조로궤당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'jorogwe';
update public.myth_stories set image_url = '/myth/stories/gogeunsan.jpg', image_alt = '고근산·범섬 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gogeunsan';
update public.myth_stories set image_url = '/myth/stories/yeoumul.jpg', image_alt = '여우물(서귀포~법환) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'yeoumul';
update public.myth_stories set image_url = '/myth/stories/gangjeong.jpg', image_alt = '강정 ''꿩 날아간 당''·새당 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gangjeong';
update public.myth_stories set image_url = '/myth/stories/gunsan.jpg', image_alt = '군산(안덕 창천) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'gunsan';
update public.myth_stories set image_url = '/myth/stories/yubanseok.jpg', image_alt = '유반석·무반석(안덕 화순) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'yubanseok';
update public.myth_stories set image_url = '/myth/stories/marado.jpg', image_alt = '마라도 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'marado';
update public.myth_stories set image_url = '/myth/stories/muljangori.jpg', image_alt = '물장오리 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'muljangori';
update public.myth_stories set image_url = '/myth/stories/sancheondan.jpg', image_alt = '산천단(아라동) 그림', image_credit = 'AI 생성 그림', image_license = null, image_source_url = null where id = 'sancheondan';
