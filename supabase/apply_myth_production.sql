-- apply_myth_production.sql — 제주 신화 DB 를 프로덕션 Supabase 에 한 번에 적용
-- Supabase 대시보드 > SQL Editor 에 이 파일 전체를 붙여넣고 Run 합니다.
-- 아래 5개 파일을 순서대로 합친 것입니다. 모두 여러 번 실행해도 안전합니다(같은 id 덮어씀).
--   1) migrations/003_myth.sql  2) migrations/004_myth_research.sql
--   3) seed_myth.sql  4) seed_myth_research.sql  5) seed_myth_images.sql
-- 적용 후 예상: myth_stories 약 69건 · myth_gods 8 · myth_packages 5
-- (원본 5개 파일에서 생성. 내용은 그 파일들을 고치세요.)

-- ======================================================================
-- >>> supabase/migrations/003_myth.sql
-- ======================================================================
-- 003_myth.sql — 내 주제(제주 신화 여행) 테이블
-- Supabase 대시보드 > SQL Editor 에서 001·002 다음에 실행합니다. (여러 번 실행해도 안전)
-- 데이터는 seed_myth.sql 로 넣습니다.
--
-- id 를 숫자 대신 글자(예: 'seolmundae')로 둔 까닭: 화면 주소(/myth 의 카드)와 사진 파일 이름이 이미 이 글자를 씁니다.
-- sort_order 는 화면에 보여 줄 순서입니다. 글자 id 로는 순서를 정할 수 없어서 따로 둡니다.

-- 1) 신화·전설 이야기 ---------------------------------------------------------
create table if not exists public.myth_stories (
  id                text primary key,
  sort_order        int  not null default 0,
  title             text not null,
  kind              text not null check (kind in ('본풀이', '전설', '민속신앙')),
  hero              text not null,                     -- 이야기의 주인공(신·사람)
  place             text,                              -- 이야기가 깃든 장소. 특정 장소가 없는 본풀이는 null
  region            text check (region in ('제주시', '서귀포시')),
  summary           text not null default '',
  story             text not null default '',
  keywords          text[] not null default '{}',
  public_title      text,                              -- 공공데이터 "제주신화정보"의 같은 이야기 제목. 없으면 null
  image_url         text,                              -- 웹의 public 폴더 안 경로(예: /myth/stories/seolmundae.jpg)
  image_alt         text not null default '',
  image_credit      text,                              -- 사진 저작자
  image_license     text,                              -- CC0 · 퍼블릭 도메인
  image_source_url  text                               -- 사진 원본 설명 쪽 주소
);

create index if not exists myth_stories_kind_idx on public.myth_stories (kind);

-- 2) 신화 여행 패키지 ---------------------------------------------------------
-- 날짜별 일정(days)은 늘 패키지와 함께 읽고 따로 찾지 않으므로 표를 나누지 않고 jsonb 한 칸에 담습니다.
create table if not exists public.myth_packages (
  id          text primary key,
  sort_order  int  not null default 0,
  title       text not null,
  myth        text not null,                           -- 따라가는 신화(신 이름)
  nights      int  not null default 0 check (nights >= 0),
  price       int  not null check (price >= 0),        -- 예시 가격(원). 실제 판매 상품이 아닙니다
  summary     text not null default '',
  season      text,                                    -- 예: '음력 2월 한정'. 늘 떠날 수 있으면 null
  days        jsonb not null default '[]'              -- [{ day, title, stops: [{ time, place, story }] }]
);

-- 3) 제주를 지키는 신들 --------------------------------------------------------
create table if not exists public.myth_gods (
  id          text primary key,
  sort_order  int  not null default 0,
  name        text not null,
  role        text not null default '',
  story       text not null default '',
  places      text[] not null default '{}'
);

-- 4) 보안 (001 과 같은 방식) -----------------------------------------------------
-- 웹·앱의 공개 키로는 읽지 못하고, 비밀 키를 가진 우리 서버만 읽습니다.
alter table public.myth_stories  enable row level security;
alter table public.myth_packages enable row level security;
alter table public.myth_gods     enable row level security;

revoke all on public.myth_stories, public.myth_packages, public.myth_gods from anon, authenticated;
grant  all on public.myth_stories, public.myth_packages, public.myth_gods to service_role;

-- 새 테이블을 PostgREST(서버가 DB 를 부르는 길목)가 바로 알아보게 합니다.
notify pgrst, 'reload schema';

-- ======================================================================
-- >>> supabase/migrations/004_myth_research.sql
-- ======================================================================
-- 004_myth_research.sql — 신화 이야기에 권역·출처·유의점 칸 더하기
-- 003_myth.sql 다음에 실행합니다. (여러 번 실행해도 안전)
-- 데이터는 seed_myth_research.sql 로 넣습니다(1차 자료 정리 문서의 장소 이야기 · 신 · 스토리 라인 패키지).
--
-- area(권역): 탐색 화면의 지역 칩. 1차 자료 정리 문서의 다섯 권역을 그대로 씁니다.
--   제주시(원도심·용담·화북) · 동부(조천·구좌·성산·표선) · 서부(애월·한림·한경) · 서귀포(중문·안덕·대정·서귀·남원) · 한라산
--   특정 장소가 없는 이야기(본풀이 등)는 null = "섬 전체".
-- sources: 이 이야기를 정리할 때 본 자료 [{ "title": "...", "url": "..." 또는 null }]. 화면에 출처로 보여 줍니다.
-- caution: 화면 카드에 짧게 붙이는 유의점(방문 예절 · 출처 논란 · 가족 여행 주의 등). 없으면 null.

alter table public.myth_stories add column if not exists area    text;
alter table public.myth_stories add column if not exists sources jsonb not null default '[]';
alter table public.myth_stories add column if not exists caution text;

-- 정해진 권역 말고 다른 글자가 들어가지 않게 막습니다(여러 번 실행해도 안전하게 지우고 다시 만듭니다).
alter table public.myth_stories drop constraint if exists myth_stories_area_check;
alter table public.myth_stories
  add constraint myth_stories_area_check check (area in ('제주시', '동부', '서부', '서귀포', '한라산'));

create index if not exists myth_stories_area_idx on public.myth_stories (area);

notify pgrst, 'reload schema';

-- ======================================================================
-- >>> supabase/seed_myth.sql
-- ======================================================================
-- seed_myth.sql — 제주 신화 여행 데이터 (이야기 20건 · 패키지 3건 · 신 4건)
-- 003_myth.sql 다음에 실행합니다. 같은 id 는 덮어쓰므로 여러 번 실행해도 안전합니다.
-- 웹의 web/src/lib/myth-stories.ts · myth-packages.ts 와 같은 내용입니다. 출처는 docs/myth-stories.md.
-- 학습용 샘플입니다. 패키지의 가격·일정은 예시이며 실제로 판매하지 않습니다.

insert into public.myth_stories
  (id, sort_order, title, kind, hero, place, region, summary, story, keywords, public_title, image_url, image_alt, image_credit, image_license, image_source_url)
values
  ('seolmundae', 1, '섬을 빚은 설문대할망', '전설', '설문대할망', '제주돌문화공원', '제주시', '치마폭에 흙을 날라 제주 섬과 한라산을 만든 거인 여신', '아주 먼 옛날, 키가 하늘에 닿는 설문대할망이 치마폭에 흙을 담아 바다 한가운데 부어 제주 섬을 만들었다고 전해집니다. 치마의 터진 구멍으로 흘러내린 흙이 오름이 되었다고 합니다.', array['창조','거인','오름']::text[], '설문대할망', '/myth/stories/seolmundae.jpg', '제주돌문화공원 풀밭에 줄지어 놓인 오래된 돌 그릇들', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Jeju_Stone_Park_04.jpg'),
  ('obaek-janggun', 2, '설문대할망과 오백장군', '전설', '오백장군', '한라산 영실기암', '서귀포시', '어머니를 그리워하다 바위가 된 오백 아들', '설문대할망은 오백 아들을 먹이려고 큰 솥에 죽을 쑤다 솥에 빠졌다고 전해집니다. 그 죽을 먹고 나서야 사실을 안 아들들은 슬피 울다 한라산 영실의 바위가 되었다고 합니다.', array['어머니','바위','한라산']::text[], '설문대할망과 오백장군 전설', '/myth/stories/obaek-janggun.jpg', '제주돌문화공원의 높은 돌기둥과 그 둘레에 선 돌 조각들', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Jeju_Stone_Park_07.jpg'),
  ('deunggyeongdol', 3, '등잔을 올린 등경돌', '전설', '설문대할망', '성산일출봉', '서귀포시', '할망이 바느질할 때 등잔을 올려놓았다는 바위', '설문대할망이 밤에 바느질을 할 때 성산일출봉 바위에 등잔을 올려 불을 밝혔다고 전해집니다. 그 바위를 등잔을 얹은 돌이라 하여 등경돌이라고 부릅니다.', array['등잔','바느질','일출']::text[], null, '/myth/stories/deunggyeongdol.jpg', '성산일출봉 오르는 길가에 우뚝 선 커다란 바위', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_03.jpg'),
  ('samseonghyeol', 4, '땅에서 솟은 세 신인', '본풀이', '고을나 · 양을나 · 부을나', '삼성혈', '제주시', '세 구멍에서 솟아나 탐라를 연 세 사람', '한라산 북쪽 땅의 세 구멍에서 고을나·양을나·부을나 세 신인이 솟아났다고 전해집니다. 이들은 사냥을 하며 살다가 바다 건너온 세 공주와 혼인해 탐라를 열었다고 합니다.', array['탐라','건국','삼성신화']::text[], '삼성혈', '/myth/stories/samseonghyeol.jpg', '삼성혈 경내 숲속에 자리한 기와 전각과 잔디밭', 'Abasaa', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Samseonghyeol_03.JPG'),
  ('cheonjiwang', 5, '해와 달이 둘이던 시절', '본풀이', '대별왕 · 소별왕', null, null, '두 해와 두 달을 활로 쏘아 하나씩 남긴 형제', '천지왕본풀이에서는 세상이 처음 생길 때 해와 달이 둘씩 떠서 낮에는 뜨겁고 밤에는 추웠다고 전해집니다. 천지왕의 아들 대별왕과 소별왕이 활로 하나씩을 쏘아 떨어뜨려 지금처럼 해와 달이 하나가 되었다고 합니다.', array['천지왕본풀이','해와 달','형제']::text[], '소별왕과두태양', '/myth/stories/cheonjiwang.jpg', '해가 뜨는 봉우리로 알려진, 바다 위의 성산일출봉 분화구', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_01.jpg'),
  ('jacheongbi', 6, '씨앗을 가져온 자청비', '본풀이', '자청비', null, null, '하늘에서 오곡 씨앗을 받아 온 농사의 여신', '세경본풀이에 나오는 자청비는 스스로 사랑을 찾아 나선 당찬 여인으로, 하늘에서 오곡 씨앗을 받아 땅에 내려왔다고 전해집니다. 그래서 농사를 돌보는 세경신으로 모셔진다고 합니다.', array['세경본풀이','농사','여신']::text[], '자청비', '/myth/stories/jacheongbi.jpg', '성산일출봉에서 내려다본 풀밭과 바닷가 마을', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Seongsan,_Jeju_Island.jpg'),
  ('yeongdeung', 7, '바람을 몰고 오는 영등할망', '민속신앙', '영등할망', '우도', '제주시', '음력 2월에 찾아와 바다에 씨를 뿌리고 떠나는 바람의 여신', '영등할망은 음력 2월 초하루에 바다 건너 제주에 들어와 보름 동안 머물며 소라·전복 씨를 뿌린다고 전해집니다. 떠날 때는 우도를 거쳐 나간다고 하여, 바닷가 마을은 영등굿으로 여신을 맞고 보냅니다.', array['바람','해녀','영등굿']::text[], '영등할망 전설', '/myth/stories/yeongdeung.jpg', '푸른 바다 건너편으로 보이는 우도', 'Abasaa', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Udo_Island_01.JPG'),
  ('yowang', 8, '해녀를 지키는 요왕', '민속신앙', '요왕(용왕)', null, null, '물질 나가는 해녀의 무사를 비는 바다의 신', '해녀들은 바다 속 요왕(용왕)이 물질하는 사람을 지켜 준다고 믿어 왔다고 전해집니다. 해마다 잠수굿을 열어 한 해 동안 사고 없이 바다에 들고 나기를 빈다고 합니다.', array['해녀','바다','잠수굿']::text[], null, '/myth/stories/yowang.jpg', '제주시에 있는 해녀 조각상', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Statue_of_Haenyeo.jpg'),
  ('ieodo', 9, '돌아오지 않는 섬, 이어도', '전설', '제주의 어부와 해녀', null, null, '바다로 나간 이들이 머문다는 남쪽 바다의 섬', '제주 사람들은 먼 남쪽 바다 어딘가에 이어도라는 섬이 있어, 바다에 나가 돌아오지 못한 이들이 그곳에서 산다고 여겼다고 전해집니다. 그래서 이어도는 슬픔과 그리움이 담긴 노래 속 섬이 되었습니다.', array['바다','그리움','노래']::text[], '이어도(전설의 이어도 상상도)', '/myth/stories/ieodo.jpg', '바닷가 바위에서 물로 들어가는 옛 제주 해녀들의 흑백 사진', '평범사(Heibonsha), 저작권 보호 기간 만료', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Ama_divers(Jeju-do).JPG'),
  ('sanbangsan', 10, '하늘로 던져진 봉우리, 산방산', '전설', '옥황상제와 사냥꾼', '산방산', '서귀포시', '한라산 꼭대기를 뽑아 던졌다는 산', '한라산에서 사냥하던 사람이 실수로 활 끝으로 옥황상제를 건드리자, 화가 난 옥황상제가 한라산 꼭대기를 뽑아 던졌다고 전해집니다. 그 봉우리가 떨어진 곳이 산방산이고, 뽑힌 자리가 백록담이 되었다고 합니다.', array['한라산','옥황상제','봉우리']::text[], '산방산전설', '/myth/stories/sanbangsan.jpg', '마을과 돌담 너머로 우뚝 솟은 산방산 바위 절벽', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Sanbangsan_Mountain_01.jpg'),
  ('sanbangdeok', 11, '산방굴의 눈물, 산방덕이', '전설', '산방덕이', '산방굴사', '서귀포시', '사람 세상의 슬픔에 바위가 된 여신', '산방산 바위에서 태어난 산방덕이는 사람과 혼인했지만, 그 아름다움을 탐낸 관리 때문에 남편을 잃었다고 전해집니다. 인간 세상을 슬퍼한 산방덕이는 산방굴로 돌아가 바위가 되었고, 굴 천장에서 떨어지는 물이 그 눈물이라고 합니다.', array['눈물','굴','여신']::text[], '산방덕이', '/myth/stories/sanbangdeok.jpg', '산방산 기슭에서 바다로 내려가는 붉은 난간 계단길', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Sanbangsan_Mountain_02.jpg'),
  ('yongmeori', 12, '용머리와 고종달', '전설', '고종달(호종단)', '용머리해안', '서귀포시', '제주의 기운을 끊으려 용의 등을 내리쳤다는 이야기', '제주에서 큰 인물이 날까 걱정한 중국 황제가 고종달을 보내 섬의 혈을 끊게 했다고 전해집니다. 고종달이 바다로 뻗은 용머리의 꼬리와 등을 칼로 내리치자 피가 흘렀다고 하며, 그 자국이 지금의 해안 바위라고 합니다.', array['용','풍수','해안']::text[], '용머리와 고종달', '/myth/stories/yongmeori.jpg', '산방산에서 내려다본, 바다로 뻗은 용머리해안', 'Bernard Gagnon', 'CC0', 'https://commons.wikimedia.org/wiki/File:Yongmeori_Coast.jpg'),
  ('yongduam', 13, '하늘로 오르지 못한 용두암', '전설', '용', '용두암', '제주시', '승천하려다 바위로 굳은 용의 머리', '한라산 신령의 옥구슬을 훔쳐 하늘로 오르려던 용이 신령의 활에 맞아 바닷가에 떨어졌다고 전해집니다. 몸은 바다에 잠기고 하늘을 향한 머리만 바위로 굳어 용두암이 되었다고 합니다.', array['용','승천','바위']::text[], '용두암 전설', '/myth/stories/yongduam.jpg', '바닷가에 머리를 치켜든 모양의 용두암', 'Jeong seolah', 'CC0', 'https://commons.wikimedia.org/wiki/File:Yongduam_in_jeju.jpg'),
  ('baengnokdam', 14, '흰 사슴이 마시는 물, 백록담', '전설', '신선과 흰 사슴', '한라산 백록담', '서귀포시', '신선들이 흰 사슴을 타고 와 물을 먹였다는 못', '한라산 꼭대기 못에는 신선들이 흰 사슴을 타고 내려와 물을 먹이며 놀았다고 전해집니다. 그래서 흰 사슴(백록)의 못, 백록담이라는 이름이 붙었다고 합니다.', array['신선','사슴','한라산']::text[], '백록이 먹는 물, 백록담', '/myth/stories/baengnokdam.jpg', '초록 분화구 바닥에 물이 고인 한라산 백록담', 'AndiW', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Hallasan_2.jpg'),
  ('ahunahopgol', 15, '하나가 모자란 아흔아홉골', '전설', '한라산의 골짜기', '한라산 아흔아홉골', '제주시', '골짜기가 백 개였다면 큰 인물이 났을 것이라는 이야기', '한라산 북쪽에는 골짜기가 아흔아홉 개 모여 있다고 전해집니다. 골짜기가 하나만 더 있어 백 개를 채웠다면 제주에서 왕이나 큰 짐승이 났을 텐데, 하나가 모자라 그러지 못했다고 합니다.', array['골짜기','한라산','숫자']::text[], '아흔아홉골', '/myth/stories/ahunahopgol.jpg', '한라산을 가운데에 그린 1702년 탐라순력도의 제주 지도 「한라장촉」', '탐라순력도(1702), 작가 미상', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Hallajangchok.jpg'),
  ('jeongbang', 16, '정방폭포와 서불과차', '전설', '서복(서불)', '정방폭포', '서귀포시', '불로초를 찾던 서복이 지나갔다는 글을 남긴 폭포', '진시황의 명으로 불로초를 찾아 나선 서복이 제주에 들렀다가, 정방폭포 절벽에 ''서불이 이곳을 지나갔다(서불과차)''는 글을 새겼다고 전해집니다. 서쪽으로 돌아갔다 하여 서귀포라는 이름이 생겼다는 이야기도 있습니다.', array['불로초','진시황','폭포']::text[], '정방폭포와 서불과차', '/myth/stories/jeongbang.jpg', '바다로 곧장 떨어지는 정방폭포', 'Abasaa', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Jeongbang_Waterfall_01.JPG'),
  ('cheonjeyeon', 17, '선녀가 내려오는 천제연', '전설', '옥황상제의 선녀', '천제연폭포', '서귀포시', '밤마다 선녀들이 내려와 목욕했다는 하늘 못', '옥황상제를 모시는 선녀들이 밤이면 몰래 내려와 맑은 못에서 목욕하고 놀다 올라갔다고 전해집니다. 그래서 하느님(천제)의 못, 천제연이라고 부른다고 합니다.', array['선녀','옥황상제','폭포']::text[], '천제연폭포전설', '/myth/stories/cheonjeyeon.jpg', '숲속 바위 절벽 아래로 떨어지는 천제연폭포', 'Abasaa', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Cheonjeyeon_Waterfall_02.JPG'),
  ('cheonjiyeon', 18, '여의주를 문 천지연의 용', '전설', '용', '천지연폭포', '서귀포시', '폭포 아래 깊은 못에 살던 용 이야기', '하늘과 땅이 만나 이룬 못이라는 천지연에는 오래전 용이 살았다고 전해집니다. 용이 여의주를 물고 하늘로 올라갔다는 이야기와 함께, 가물 때 이곳에서 비를 빌었다고 합니다.', array['용','여의주','폭포']::text[], '천지연폭포전설', '/myth/stories/cheonjiyeon.jpg', '숲으로 둘러싸인 천지연폭포와 그 아래 못', 'Abasaa', '퍼블릭 도메인', 'https://commons.wikimedia.org/wiki/File:Cheonjiyeon_Waterfall.JPG'),
  ('yeonbukjeong', 19, '북쪽을 그리는 연북정', '전설', '유배 온 선비들', '조천 연북정', '제주시', '임금의 소식을 기다리며 북쪽을 바라보던 정자', '육지에서 제주로 귀양 온 사람들이 조천 포구의 정자에 올라 북쪽 한양 임금의 소식을 기다렸다고 전해집니다. 북쪽(임금)을 그리워한다는 뜻에서 연북정이라는 이름이 붙었다고 합니다.', array['유배','그리움','포구']::text[], '연북정전설', '/myth/stories/yeonbukjeong.jpg', '현무암 돌담에 둘러싸인 붉은 기둥의 정자 연북정', 'Nt', 'CC0', 'https://commons.wikimedia.org/wiki/File:Yeonbukjeong_1.jpg'),
  ('dolhareubang', 20, '마을을 지키는 돌하르방', '민속신앙', '돌하르방', null, null, '성문 앞에서 나쁜 기운을 막아 주던 돌 할아버지', '돌하르방은 옛 제주 성문 앞에 서서 나쁜 기운이 들어오지 못하게 막아 주는 수호신 역할을 했다고 전해집니다. 우석목·벅수머리 같은 다른 이름으로도 불렸다고 합니다.', array['수호신','성문','돌']::text[], null, '/myth/stories/dolhareubang.jpg', '박물관 건물 앞에 나란히 선 돌하르방 셋', 'lumoplank', 'CC0', 'https://commons.wikimedia.org/wiki/File:Oreums_of_Jeju_-_JejuOreums2532.jpg')
on conflict (id) do update set
  sort_order = excluded.sort_order, title = excluded.title, kind = excluded.kind, hero = excluded.hero, place = excluded.place,
  region = excluded.region, summary = excluded.summary, story = excluded.story, keywords = excluded.keywords,
  public_title = excluded.public_title, image_url = excluded.image_url, image_alt = excluded.image_alt,
  image_credit = excluded.image_credit, image_license = excluded.image_license, image_source_url = excluded.image_source_url;

insert into public.myth_packages (id, sort_order, title, myth, nights, price, summary, season, days)
values
  ('seolmundae', 1, '설문대할망 창조 신화 길', '설문대할망', 2, 389000, '거인 여신이 빚은 섬의 큰 풍경을 따라갑니다.', null, '[{"day":1,"title":"여신을 만나는 날","stops":[{"time":"오후","place":"제주돌문화공원","story":"설문대할망과 오백장군 이야기를 담은 공원"}]},{"day":2,"title":"오백 아들의 바위","stops":[{"time":"오전","place":"한라산 영실 코스","story":"어머니를 그리다 바위가 된 오백장군"},{"time":"오후","place":"산방산","story":"한라산 봉우리를 뽑아 던졌다는 산"}]},{"day":3,"title":"등잔을 올린 자리","stops":[{"time":"오전","place":"성산일출봉","story":"할망이 등잔을 올렸다는 등경돌 이야기"}]}]'::jsonb),
  ('samseong', 2, '탐라 개국 신화 여행', '고·양·부 삼신인', 1, 219000, '섬나라 탐라가 시작된 땅과 혼례의 연못을 찾아갑니다.', null, '[{"day":1,"title":"세 사람이 솟아난 땅","stops":[{"time":"오후","place":"삼성혈","story":"고·양·부 세 신인이 솟아났다는 구멍"},{"time":"저녁","place":"제주목 관아","story":"탐라 이후 제주의 중심이던 자리"}]},{"day":2,"title":"바다 건너온 세 공주","stops":[{"time":"오전","place":"혼인지","story":"세 신인과 세 공주가 혼례를 올렸다는 연못"}]}]'::jsonb),
  ('yeongdeung', 3, '바람의 여신 영등할망', '영등할망', 2, 359000, '여신이 들어오는 포구에서 떠나는 섬까지 함께 걷습니다.', '음력 2월 한정', '[{"day":1,"title":"여신이 들어오는 포구","stops":[{"time":"오후","place":"귀덕 복덕개","story":"영등할망이 제주에 들어온다는 포구"}]},{"day":2,"title":"굿으로 맞는 바람","stops":[{"time":"오전","place":"칠머리당","story":"유네스코 인류무형문화유산 칠머리당 영등굿"}]},{"day":3,"title":"여신을 배웅하는 섬","stops":[{"time":"오전","place":"우도","story":"영등할망이 제주를 떠나는 길목"}]}]'::jsonb)
on conflict (id) do update set
  sort_order = excluded.sort_order, title = excluded.title, myth = excluded.myth, nights = excluded.nights,
  price = excluded.price, summary = excluded.summary, season = excluded.season, days = excluded.days;

insert into public.myth_gods (id, sort_order, name, role, story, places)
values
  ('seolmundae', 1, '설문대할망', '섬을 빚은 거인 여신', '치마폭에 흙을 날라 제주 섬과 한라산을 만들었다고 전해집니다.', array['제주돌문화공원','한라산 영실']::text[]),
  ('samseong', 2, '고·양·부 삼신인', '탐라를 연 세 사람', '땅속에서 솟아나 바다 건너온 세 공주와 혼인하고 탐라를 열었다고 합니다.', array['삼성혈','혼인지']::text[]),
  ('yeongdeung', 3, '영등할망', '바람을 몰고 오는 바다의 여신', '음력 2월 초하루에 찾아와 바다에 씨를 뿌리고 보름께 떠난다고 전해집니다.', array['칠머리당','귀덕 복덕개']::text[]),
  ('baekjuddo', 4, '백주또', '신들의 어머니', '송당 마을의 본향신으로, 많은 자식 신들이 제주 곳곳의 마을신이 되었다고 합니다.', array['송당 본향당']::text[])
on conflict (id) do update set
  sort_order = excluded.sort_order, name = excluded.name, role = excluded.role, story = excluded.story, places = excluded.places;

-- ======================================================================
-- >>> supabase/seed_myth_research.sql
-- ======================================================================
-- seed_myth_research.sql — 1차 자료 정리(제주 신화 패키지 여행) 문서를 DB 에 넣습니다.
-- 004_myth_research.sql 다음, seed_myth.sql 다음에 실행합니다. 같은 id 는 덮어쓰므로 여러 번 실행해도 안전합니다.
-- 내용: 기존 이야기 20건에 권역·출처·유의점을 더하고 문서와 겹치는 줄거리를 보강, 장소 이야기 42건 추가,
--       신 8명(문서의 핵심 신화 캐릭터), 패키지 5개(문서의 스토리 라인, 일정·가격은 예시).
-- 이야기는 지역N문화 · 지방문화원 자료(『제주신화집 2』·『제주전설집 2』) · 나무위키를 읽고 직접 짧게 요약했습니다(원문을 옮기지 않음).
-- 출처는 각 이야기의 sources 칸에 있습니다. 판본마다 이야기가 조금씩 달라 '전해집니다'로 적습니다.

-- 1) 기존 이야기 보강 ---------------------------------------------------------
update public.myth_stories set sort_order = 10, area = '제주시', sources = '[{"title": "지역N문화 「삼성혈비」", "url": "https://ncms.nculture.org/archival/story/6351"}, {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, caution = null, story = '한라산 북쪽 땅의 세 구멍에서 고을나·양을나·부을나 세 신인이 솟아났다고 전해집니다. 이들은 바다 건너 벽랑국에서 온 세 공주와 혼인하고 탐라를 열었습니다. 지금도 삼성혈에서는 봄(4월 10일)·가을(10월 10일)·건시(12월 10일)에 제사를 지냅니다.', keywords = array['탐라','건국','삼성신화','제사']::text[] where id = 'samseonghyeol';
update public.myth_stories set sort_order = 15, area = '제주시', sources = '[{"title": "지역N문화 「용머리바위」", "url": "https://ncms.nculture.org/origin-of-place-names/story/9792"}, {"title": "지역N문화 #제주 설화", "url": "https://www.nculture.org/tag/cultureTagList.do?searchTag=%EC%A0%9C%EC%A3%BC%20%EC%84%A4%ED%99%94"}]'::jsonb, caution = null, story = '용두암에는 두 가지 이야기가 전해집니다. 용이 되려던 백마가 장수에게 잡혀 바위가 되었다는 이야기, 그리고 한라산 신령의 구슬을 훔쳐 달아나던 용이 화살을 맞고 그대로 굳었다는 이야기입니다.', keywords = array['용','백마','승천','바위','구슬']::text[] where id = 'yongduam';
update public.myth_stories set sort_order = 21, area = '동부', sources = '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null where id = 'seolmundae';
update public.myth_stories set sort_order = 22, area = '동부', sources = '[]'::jsonb, caution = null where id = 'yeonbukjeong';
update public.myth_stories set sort_order = 33, area = '동부', sources = '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '설문대할망이 밤에 바느질을 할 때 성산일출봉 바위에 등잔을 올려 불을 밝혔다고 전해집니다. 그 바위를 등잔을 얹은 돌이라 하여 등경돌이라 부릅니다. 일출봉은 봉우리가 아흔아홉 개라 제주에 맹수가 살지 않는다는 이야기도 함께 전해집니다.', keywords = array['등잔','바느질','일출','아흔아홉']::text[] where id = 'deunggyeongdol';
update public.myth_stories set sort_order = 31, area = '동부', sources = '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '영등할망은 어부들을 구하다 외눈박이 거인들에게 몸이 찢겼고, 머리는 우도에, 몸통은 성산에, 다리는 한림 한수리에 닿았다고 전해집니다. 해마다 음력 2월 초하루에 찾아와 보름 동안 바다에 미역·소라 씨를 뿌리고 떠난다고 합니다.', keywords = array['바람','해녀','영등굿','음력 2월','외눈박이']::text[] where id = 'yeongdeung';
update public.myth_stories set sort_order = 51, area = '서귀포', sources = '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '한라산 꼭대기를 설문대할망(또는 옥황상제의 화살에 맞은 사냥꾼 이야기에서는 옥황상제)이 뽑아 던져 산방산이 되었고, 뽑힌 자리가 백록담이 되었다고 전해집니다.', keywords = array['한라산','옥황상제','봉우리','설문대할망']::text[] where id = 'sanbangsan';
update public.myth_stories set sort_order = 52, area = '서귀포', sources = '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '산방굴에 살던 여신 산방덕은 사람 세상의 욕심에 상처받아 굴로 돌아가 바위가 되었고, 그 눈물이 지금도 굴 천장에서 떨어지는 샘물이 되었다고 전해집니다.' where id = 'sanbangdeok';
update public.myth_stories set sort_order = 53, area = '서귀포', sources = '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null where id = 'yongmeori';
update public.myth_stories set sort_order = 55, area = '서귀포', sources = '[]'::jsonb, caution = '역사가 아닌 전설로 전해지는 이야기예요' where id = 'jeongbang';
update public.myth_stories set sort_order = 56, area = '서귀포', sources = '[]'::jsonb, caution = null where id = 'cheonjiyeon';
update public.myth_stories set sort_order = 57, area = '서귀포', sources = '[]'::jsonb, caution = null where id = 'cheonjeyeon';
update public.myth_stories set sort_order = 70, area = '한라산', sources = '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "지역N문화 「한라산」", "url": "https://ncms.nculture.org/mountain-n-spring/story/8236"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '흰 사슴을 탄 신선들이 내려와 물을 먹이던 곳이라 백록담이라 부른다고 전해집니다. 104살 된 교래리 포수가 백록을 쏠 뻔했다는 이야기, 설문대할망이 봉우리를 꺾어 던진 자리라는 이야기도 함께 전해집니다.', keywords = array['신선','사슴','한라산','포수']::text[] where id = 'baengnokdam';
update public.myth_stories set sort_order = 71, area = '한라산', sources = '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = '출처 논란: 다른 여신의 이야기가 1950년대에 설문대할망 이야기로 붙었다는 주장이 있어요' where id = 'obaek-janggun';
update public.myth_stories set sort_order = 73, area = '한라산', sources = '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, caution = null, story = '한라산 북쪽의 골짜기가 백 개에서 하나 모자란 아흔아홉 개라서, 제주에는 범 같은 맹수도, 큰 인물도 나지 않는다고 전해집니다.', keywords = array['골짜기','한라산','숫자','맹수']::text[] where id = 'ahunahopgol';
update public.myth_stories set sort_order = 90, area = null, sources = '[]'::jsonb, caution = null where id = 'cheonjiwang';
update public.myth_stories set sort_order = 91, area = null, sources = '[{"title": "나무위키 「자청비」", "url": "https://namu.wiki/w/%EC%9E%90%EC%B2%AD%EB%B9%84"}]'::jsonb, caution = '『제주신화집 2』는 본풀이를 소설처럼 다시 쓴 책이라, 세부 묘사는 여러 판본 중 하나예요', story = '자청비는 남장을 하고 문도령과 함께 글공부를 하다 사랑에 빠졌다고 전해집니다. 서천꽃밭의 환생꽃·멸망꽃으로 여러 시련을 넘긴 뒤 하늘에서 오곡 씨앗을 가져와 농사의 신이 되었고, 일꾼 정수남은 소와 말을 돌보는 신이 되었다고 합니다.', keywords = array['세경본풀이','농사','여신','서천꽃밭','정수남']::text[] where id = 'jacheongbi';
update public.myth_stories set sort_order = 92, area = null, sources = '[]'::jsonb, caution = null where id = 'yowang';
update public.myth_stories set sort_order = 93, area = null, sources = '[]'::jsonb, caution = null where id = 'ieodo';
update public.myth_stories set sort_order = 94, area = null, sources = '[]'::jsonb, caution = null where id = 'dolhareubang';

-- 2) 새 장소 이야기 (사진은 아직 없어 화면에서 사진 자리로 보입니다) ------------------
insert into public.myth_stories
  (id, sort_order, title, kind, hero, place, region, area, summary, story, keywords, sources, caution, image_alt)
values
  ('samsaseok', 11, '도읍을 정한 화살, 삼사석', '전설', '고·양·부 삼신인', '삼사석', '제주시', '제주시', '세 시조가 쏜 화살이 꽂혔다는 돌', '탐라의 세 시조가 도읍을 정하려고 화살을 쏘았는데, 그 화살이 꽂힌 돌이 삼사석이라고 전해집니다. 화살이 떨어진 자리가 지금의 일도·이도·삼도동이 되었다고 합니다.', array['탐라','화살','도읍','일도','이도','삼도']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, null, ''),
  ('hwabuk-mireuk', 12, '바다에서 건진 돌미륵, 윤동지영감', '본풀이', '윤동지영감', '화북 포구', '제주시', '제주시', '낚시에 걸려 올라온 돌미륵을 모신 이야기', '화북의 윤 동지가 낚시를 하다 돌미륵을 건져 올려 모셨더니, 고기가 잘 잡히고 병도 나았다고 전해집니다. 지금은 아이를 원하는 여인들이 찾아와 비는 신이 되었다고 합니다.', array['돌미륵','포구','낚시','아이']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('jocheonseok', 13, '하늘에 제사한 돌, 조천석', '전설', '서불', '조천석(산지천 입구)', '제주시', '제주시', '불로초를 찾던 서불 일행이 새겼다는 ''朝天''', '진시황의 명으로 불로초를 찾아 나선 서불 일행이 조천포구에 내려 하늘에 제사를 지내고 ''朝天''이라는 글자를 새겼다는 전설이 전해집니다.', array['서불','불로초','진시황','포구']::text[], '[{"title": "지역N문화 「조천석」", "url": "https://ncms.nculture.org/stonecraft/story/6820"}, {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '역사가 아닌 전설로 전해지는 이야기예요', ''),
  ('malmeori', 14, '바다로 들어간 백마, 말머리', '전설', '정 서방과 백마', '말머리(용담동)', '제주시', '제주시', '힘센 정 서방을 따라 바다로 뛰어든 백마', '힘이 센 정 서방이 바다에 던져지자 그의 백마가 울며 뒤따라 바다로 들어갔다고 전해집니다. 진짜 장수를 기다리던 백마가 허수아비 장사에게 잡혔다가 빠져나갔다는 이야기도 있습니다.', array['백마','장수','용담','바다']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('yongyeon', 16, '비를 부른 굿, 용연', '민속신앙', '고씨 심방', '용연(용담동)', '제주시', '제주시', '가뭄에 목숨을 건 이레 굿으로 비를 부른 곳', '큰 가뭄이 들자 고씨 심방이 목숨을 걸고 이레(7일) 동안 굿을 했더니 비가 쏟아졌다고 전해집니다. 그 뒤로 용연은 비를 비는 기우제를 지내는 곳이 되었다고 합니다.', array['기우제','가뭄','심방','굿','용']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('gwangpyeongdang', 17, '밥 한 그릇의 은혜, 광평당', '본풀이', '현씨', '노형동 광평당', '제주시', '제주시', '굶주린 여인에게 밥을 바쳐 부자가 된 현씨', '현씨가 굶주린 여인에게 밥을 바쳤더니 그 뒤로 집안이 크게 일어났고, 그 여인을 모시는 당이 생겼다고 전해집니다.', array['밥','은혜','부자','당']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('gangchogwanmul', 18, '비둘기가 날아간 샘, 강초관물', '전설', '강 초관', '신촌리 강초관물(조천)', '제주시', '제주시', '금기를 어기자 비둘기가 날고 샘이 솟은 자리', '묏자리를 파다가 지켜야 할 금기를 어기자 땅속에서 비둘기가 날아가고 그 자리에서 샘이 솟았다고 전해집니다.', array['샘','비둘기','금기','묏자리','물']::text[], '[{"title": "지역N문화 「강초관물」", "url": "https://ncms.nculture.org/origin-of-place-names/story/9790"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('songdang', 20, '신들의 어머니, 금백주와 소천국', '본풀이', '금백주 · 소천국', '송당리', '제주시', '동부', '368명 마을 신들이 태어난 신들의 고향', '농사를 짓던 금백주(백주또)는 밭 갈던 소를 잡아먹은 남편 소천국과 살림을 갈랐다고 전해집니다. 둘 사이의 아들 18, 딸 28, 손자 78을 비롯해 모두 368명의 자손이 제주 곳곳 마을의 당신(堂神)이 되었다고 합니다.', array['송당','백주또','당신','가계도','농사','사냥']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '『제주신화집 2』는 본풀이를 소설처럼 다시 쓴 책이라, 세부 묘사는 여러 판본 중 하나예요', ''),
  ('deokcheon', 23, '송당의 첫째 아들, 문국성', '본풀이', '문국성', '덕천리 본향당', '제주시', '동부', '송당 신의 첫째 아들을 모신 마을 당', '덕천리 본향당은 송당 금백주의 첫째 아들 문국성을 마을의 신으로 모신다고 전해집니다.', array['송당','본향당','아들']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('wahul', 24, '쫓겨난 여신, 서정승따님애기', '본풀이', '서정승따님애기', '와흘리 본향당(조천)', '제주시', '동부', '돼지고기 냄새를 맡은 죄로 쫓겨난 여신', '서정승따님애기는 아이를 가졌을 때 돼지고기 냄새를 맡은 죄로 쫓겨났고, 지금은 팽나무 신목 옆 작은 제단에 모셔져 있다고 전해집니다.', array['돼지고기','금기','팽나무','본향당']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('wasan', 25, '아이를 지키는 불도삼승또', '민속신앙', '불도삼승또', '와산리 불돗당(조천)', '제주시', '동부', '아이의 잉태·출산·육아를 맡은 신', '와산리 불돗당은 아이를 갖고 낳고 기르는 일을 돌보는 불도삼승또를 모시는 곳으로, 팽나무 아래 바위를 신의 몸으로 여긴다고 전해집니다.', array['삼승할망','아이','출산','팽나무']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('gimnyeong-gwe', 26, '바다를 건너온 영웅, 궤눼깃도', '본풀이', '궤눼깃도', '김녕리 궤', '제주시', '동부', '용궁을 거쳐 돌아와 김녕의 신이 된 여덟째 아들', '금백주의 여덟째 아들 궤눼깃도는 무쇠 석함에 담겨 바다에 버려졌다가 용궁을 거쳐 대장군이 되어 돌아왔다고 전해집니다. 그는 김녕의 얕은 굴(궤)에 자리 잡았고, 마을은 지금도 돼지를 통째로 바치는 돗제를 지낸다고 합니다.', array['송당','용궁','돗제','돼지','잠수굿']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('dureoksan', 27, '보름에만 드러나는 바닷속 산, 두럭산', '전설', '설문대할망', '두럭산(김녕 앞바다)', '제주시', '동부', '설문대할망의 빨래판이자 용마가 태어나는 곳', '김녕 앞바다의 두럭산은 음력 3월 보름에만 물 위로 드러난다고 전해집니다. 설문대할망이 빨래할 때 쓰던 빨래판이고, 한라산 장수가 탈 용마가 태어나는 곳이라는 이야기가 함께 전해집니다.', array['설문대할망','빨래','용마','바다']::text[], '[{"title": "지역N문화 「두럭산」", "url": "https://ncms.nculture.org/mountain-n-spring/story/8240"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('garitbaengdi', 28, '물을 데려간 흰 개, 가릿뱅디', '전설', '흰 개(수신)', '가릿뱅디(구좌)', '제주시', '동부', '흰 개가 쫓겨나자 물도 따라간 이야기', '소를 잡아먹던 흰 개는 사실 물의 신이었는데, 김녕으로 쫓겨가자 마을의 물도 함께 따라갔다고 전해집니다.', array['물','흰 개','수신','구좌']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('woljeong', 29, '소와 말을 비는 마불림제', '민속신앙', '정수남', '월정리 본향당', '제주시', '동부', '축산신 정수남에게 소·말의 번성을 비는 제', '월정리에서는 음력 7월 14일 마불림제를 지내며, 자청비의 일꾼이었다가 축산의 신이 된 정수남에게 소와 말이 잘 자라기를 빈다고 전해집니다. 자청비 이야기와 이어지는, 지금까지 찾은 유일한 장소입니다.', array['정수남','자청비','마불림제','소','말']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('sincheon-hyeon', 32, '오라버니를 따라간 누이, 현씨일월', '본풀이', '현씨일월', '신천리', '서귀포시', '동부', '몸을 던져 마을을 지키는 신이 된 누이', '오라버니들이 탄 배가 바다에 가라앉자, 누이는 연대에 올라 몸을 던졌고 마을을 지키는 신이 되었다고 전해집니다.', array['누이','배','수호신','연대']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '죽음이 나오는 이야기예요. 가족 여행이라면 순화해서 들려주세요', ''),
  ('yonggung-olle', 34, '남해용궁의 대문, 용궁올레', '전설', '해녀 송댁', '용궁올레(신천·신풍)', '서귀포시', '동부', '용궁에 들어갔다 강아지를 따라 나온 해녀', '신천·신풍 바닷가의 용궁올레는 남해용궁으로 들어가는 대문이라고 전해집니다. 해녀 송댁이 이곳으로 용궁에 들어갔다가 강아지를 따라 다시 나왔다는 이야기가 있습니다.', array['용궁','해녀','강아지','바다']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('susan-jinan', 35, '성을 지킨 아이, 진안할망', '본풀이', '진안할망', '수산리 수산진성', '서귀포시', '동부', '무너지는 성을 위해 희생된 아이가 신이 된 이야기', '자꾸 무너지는 수산진성을 쌓으려고 아이가 희생되었고, 그 아이가 지금은 시험 합격을 돌보는 진안할망으로 모셔진다고 전해집니다.', array['성','희생','시험','합격']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '아이가 희생되는 이야기예요. 가족 여행이라면 순화해서 들려주세요', ''),
  ('seongeup', 36, '산과 바위가 된 연인, 영주산과 무선돌', '전설', '총각과 처녀', '성읍리', '서귀포시', '동부', '성읍 마을에 얽힌 여러 전설', '성읍에는 총각과 처녀가 영주산과 무선돌이 되었다는 이야기, 곱은소의 처녀 귀신, 구렁팟 당신, 주인을 따라 죽은 개의 무덤 이야기가 함께 전해집니다.', array['영주산','무선돌','연인','개무덤','민속마을']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('tosan', 37, '용왕의 딸, 일뤠할망', '본풀이', '일뤠할망(토산 여드렛도)', '토산리', '서귀포시', '동부', '아이의 병을 고치는 일뤳당 신앙의 발원지', '용왕의 딸 일뤠할망은 남편에게 버림받아 마라도로 귀양 가 일곱 아들을 낳았고, 남편의 첩이 데려와 함께 길렀다고 전해집니다. 토산 처녀를 따라다닌다는 칠성뱀 이야기도 이곳에서 전해집니다.', array['용왕','아이','병','일뤳당','뱀','마라도']::text[], '[{"title": "지역N문화 「토산리 본향당 대제」", "url": "https://ncms.nculture.org/faith/story/8879"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '토산본향당은 외부인 참관을 매우 꺼려요. 바깥에서 설명만 들어요', ''),
  ('gasi', 38, '중산간 마을의 씨점, 구석물당', '민속신앙', '삼천벡메또 · 일뤠당신', '가시리 구석물당(표선)', '서귀포시', '동부', '씨앗으로 한 해 농사를 점치는 당', '가시리 구석물당은 삼천벡메또와 일뤠당신을 모시며, 중산간 마을 사람들이 씨앗으로 한 해 농사를 점치던 곳이라고 전해집니다.', array['씨점','농사','중산간','당']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('jangsumul', 40, '장군의 발자국 샘, 장수물', '전설', '김통정 장군', '항파두리 장수물(애월 고성리)', '제주시', '서부', '성에서 뛰어내린 발자국에서 솟은 샘', '삼별초의 김통정 장군이 항파두리성에서 뛰어내리며 남긴 발자국에서 샘이 솟았다고 전해집니다.', array['삼별초','장군','샘','물','항파두리']::text[], '[{"title": "지역N문화 「장수물·안덕샘·몰래물」", "url": "https://ncms.nculture.org/mountain-n-spring/story/8595"}, {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, null, ''),
  ('hwangdari', 41, '남편을 쫓아낸 송씨할망', '본풀이', '송씨할망', '상귀리 황다리궤당(애월)', '제주시', '서부', '술과 돼지고기 냄새 나는 남편을 쫓아낸 여신', '송씨할망은 술과 돼지고기 냄새를 풍기는 남편을 쫓아냈다고 전해집니다. 돼지고기를 꺼리는 제주 여신 이야기 가운데 하나입니다.', array['돼지고기','금기','여신','애월']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('soe-jugeun-mot', 42, '쇠 죽은 못', '전설', '과부', '하가리 쇠 죽은 못(애월)', '제주시', '서부', '일하지 않는 머슴 대신 밭을 갈던 과부의 소', '일하지 않는 머슴 대신 과부가 직접 밭을 갈다가 소가 죽은 자리가 못이 되었다고 전해집니다.', array['소','못','과부','밭']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('biyangdo', 43, '떠내려오다 멈춘 섬, 비양도', '전설', '해녀', '비양도(한림)', '제주시', '서부', '해녀의 외침에 멈춰 선 섬', '먼바다에서 떠내려오던 섬이 해녀가 놀라 외친 소리에 그 자리에 멈춰 비양도가 되었다고 전해집니다.', array['섬','해녀','한림']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('suwon-yeongdeung', 44, '영등할망을 맞는 수원리 영등굿', '민속신앙', '영등할망', '수원리(한림)', '제주시', '서부', '영등손맞이가 남은 두 곳 중 하나', '한림 수원리는 음력 2월 초하루에 영등할망을 맞는 영등손맞이 굿이 지금까지 남아 있는 두 곳 가운데 하나라고 전해집니다.', array['영등할망','영등굿','음력 2월','한림']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('suwolbong', 45, '누나를 그리는 눈물, 수월봉과 녹고물', '전설', '수월 · 녹고 남매', '고산리 수월봉', '제주시', '서부', '동생의 눈물이 샘이 된 이야기', '약초를 캐던 누나 수월이 절벽에서 떨어지자, 동생 녹고가 흘린 눈물이 샘이 되어 녹고물이라 불린다고 전해집니다.', array['남매','눈물','샘','물','약초']::text[], '[{"title": "지역N문화 「녹고물」", "url": "https://ncms.nculture.org/origin-of-place-names/story/9789"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '죽음이 나오는 이야기예요. 가족 여행이라면 순화해서 들려주세요', ''),
  ('samban', 46, '고향의 돌을 몰랐던 윤무순', '전설', '윤무순', '당산봉 삼반석(고산)', '제주시', '서부', '고향의 삼반석을 몰라 망신당한 이야기', '고산의 윤무순은 서울에 가서 고향 당산봉의 삼반석에 대해 묻는 말에 답하지 못해 망신을 당했다고 전해집니다.', array['고향','돌','고산']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('chagwido', 47, '돌이 된 막내아들, 차귀도', '전설', '설문대할망의 막내아들', '차귀도', '제주시', '서부', '오백장군의 막내가 홀로 돌이 되었다는 섬', '설문대할망의 막내아들이 형들과 떨어져 홀로 차귀도 앞바다의 바위가 되었다고 전해집니다.', array['설문대할망','오백장군','섬','바위']::text[], '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}]'::jsonb, '출처 논란: 다른 여신의 이야기가 1950년대에 설문대할망 이야기로 붙었다는 주장이 있어요', ''),
  ('jeolbuam', 48, '남편을 기다린 절벽, 절부암', '전설', '고씨 부인', '용수리 절부암', '제주시', '서부', '사흘 뒤 남편 시신이 떠오른 절벽', '바다에서 돌아오지 않는 남편의 시신을 찾다 숨진 고씨 부인의 절벽 아래로, 사흘 뒤 남편의 시신이 떠올랐다고 전해집니다. 용수리에는 방사탑 두 기도 남아 있습니다. (절부암제 날짜는 자료마다 달라 음력 2월 7일 또는 3월 15일로 전해집니다)', array['부부','절벽','방사탑','제사']::text[], '[{"title": "지역N문화 「절부암제」", "url": "https://ncms.nculture.org/faith/story/8895"}, {"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, '죽음이 나오는 이야기예요. 가족 여행이라면 순화해서 들려주세요', ''),
  ('seogwi-bonhyang', 50, '세 마을이 혼인하지 않는 까닭, 바람웃또', '본풀이', '바람웃또 · 고산국 · 지산국', '서귀본향당', '서귀포시', '서귀포', '언니와 동생, 바람웃또의 삼각관계', '바람웃또는 언니 고산국과 혼인하고는 동생 지산국과 달아났고, 고산국이 뒤쫓아 와 화살과 돌을 던져 땅을 나눴다고 전해집니다. 그래서 서귀·서홍·동홍 세 마을은 서로 혼인하지 않는다고 합니다.', array['삼각관계','혼인','자매','화살','서홍동','동홍동']::text[], '[{"title": "지역N문화 「바람웃또」", "url": "https://ncms.nculture.org/traditional-stories/story/143"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('oedolgae', 54, '남편을 기다린 바위, 외돌개', '전설', '할망 · 최영 장군', '외돌개', '서귀포시', '서귀포', '할망바위와 장군바위 두 이야기', '고기잡이 나간 남편을 기다리다 돌이 된 할망바위라는 이야기, 최영 장군이 이 바위를 장군처럼 꾸며 목호를 물리쳤다는 장군바위 이야기가 함께 전해집니다.', array['바위','기다림','최영','목호']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('seopseom', 58, '야광주와 붓 바위, 섶섬과 문필봉', '전설', '뱀', '섶섬·문필봉(보목동)', '서귀포시', '서귀포', '야광주를 찾지 못한 뱀과 학자를 낳은 바위', '섶섬에는 야광주를 찾지 못하고 죽은 뱀의 원혼 이야기가, 보목의 문필봉에는 붓 모양 바위 덕분에 학자가 많이 났다는 이야기가 전해집니다.', array['뱀','야광주','붓','학자','보목']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('jorogwe', 59, '일곱 형제를 살린 노인, 조로궤당', '본풀이', '노인', '보목리 조로궤당', '서귀포시', '서귀포', '외눈박이섬에서 형제를 구해 준 노인을 모신 굴', '외눈박이들이 사는 섬에 떠밀려 간 일곱 형제를 한 노인이 살려 주었고, 형제들은 돌아와 그 노인을 바위굴에 모셨다고 전해집니다.', array['외눈박이','형제','표류','굴']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('gogeunsan', 60, '할망이 걸터앉은 산, 고근산과 범섬', '전설', '설문대할망', '고근산·범섬', '서귀포시', '서귀포', '엉덩이를 걸치고 다리를 뻗어 범섬에 구멍을 낸 할망', '설문대할망이 고근산에 엉덩이를 걸치고 앉아 다리를 뻗었더니 발끝이 범섬에 닿아 구멍이 뚫렸다고 전해집니다.', array['설문대할망','범섬','구멍','오름']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('yeoumul', 61, '미녀로 변한 여우, 여우물', '전설', '백 년 묵은 여우', '여우물(서귀포~법환)', '서귀포시', '서귀포', '해골을 쓰고 미녀로 변한 여우', '백 년 묵은 여우가 해골을 쓰고 아름다운 여인으로 변해 사람을 홀렸다는 이야기가 전해집니다.', array['여우','둔갑','법환']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('gangjeong', 62, '꿩 날아간 당과 새당할망', '본풀이', '새당할망', '강정 ''꿩 날아간 당''·새당', '서귀포시', '서귀포', '당을 태운 양반과 쫓겨난 여신', '강정에는 당을 불태운 양반 이야기가 남은 ''꿩 날아간 당'', 돼지고기 때문에 쫓겨난 새당할망 이야기가 전해집니다.', array['돼지고기','금기','강정','당']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '살아 있는 신앙의 당이에요. 굿 참관은 피하고 바깥에서 설명을 들어요', ''),
  ('gunsan', 63, '하룻밤에 솟은 산, 군산', '전설', '용왕의 아들', '군산(안덕 창천)', '서귀포시', '서귀포', '훈장에게 글을 배운 용왕 아들의 보은', '강씨 훈장에게 글을 배운 용왕의 아들이 은혜를 갚으려고 하룻밤 사이에 산을 솟게 했다고 전해집니다.', array['용왕','보은','훈장','오름']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('yubanseok', 64, '두 마을의 바위 싸움, 유반석·무반석', '전설', '화순 동·서 마을', '유반석·무반석(안덕 화순)', '서귀포시', '서귀포', '동쪽과 서쪽 마을의 기운 겨루기', '안덕 화순의 동쪽과 서쪽 마을이 마을을 지키는 바위의 기운을 두고 다투었다는 이야기가 전해집니다.', array['바위','마을','화순']::text[], '[{"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, null, ''),
  ('marado', 65, '해녀를 지키는 애기업개 할망', '본풀이', '애기업개 할망', '마라도', '서귀포시', '서귀포', '마라도 해녀의 수호신, 일뤠할망의 귀양지', '마라도에는 해녀를 지키는 애기업개 할망 이야기가 전해지고, 용왕의 딸 일뤠할망이 귀양 와 아들들을 낳은 곳이라고도 합니다. 설문대할망의 다리가 닿은 곳이라는 이야기도 있습니다.', array['해녀','수호신','섬','일뤠할망']::text[], '[{"title": "지역N문화 #제주 설화", "url": "https://www.nculture.org/tag/cultureTagList.do?searchTag=%EC%A0%9C%EC%A3%BC%20%EC%84%A4%ED%99%94"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '아이가 희생되는 이야기예요. 가족 여행이라면 순화해서 들려주세요', ''),
  ('muljangori', 72, '할망이 잠긴 산정호수, 물장오리', '전설', '설문대할망', '물장오리', '제주시', '한라산', '설문대할망이 들어가 한라산신이 된 곳', '깊이를 자랑하던 설문대할망이 물장오리에 들어갔다가 그대로 잠겨 한라산의 신이 되었다고 전해집니다. 지금은 람사르 습지로 보호받는 곳이라 들어가려면 미리 허가를 받아야 합니다.', array['설문대할망','산정호수','람사르','한라산신']::text[], '[{"title": "나무위키 「설문대할망」", "url": "https://namu.wiki/w/%EC%84%A4%EB%AC%B8%EB%8C%80%ED%95%A0%EB%A7%9D"}, {"title": "『제주신화집 2』(2011)·『제주전설집 2』(2012), 제주문화원", "url": "https://www.nculture.org/res/resourcesList.do"}]'::jsonb, '보호 습지라 사전 허가가 필요해요', ''),
  ('sancheondan', 74, '한라산신에게 올리는 제단, 산천단', '민속신앙', '이약동 목사', '산천단(아라동)', '제주시', '한라산', '1469년 목사 이약동이 세운 한라산신제 제단', '추운 겨울 한라산 꼭대기까지 올라가 제사를 지내다 백성이 다치는 것을 막으려고, 1469년 목사 이약동이 산 아래 이곳에 한라산신제 제단을 세웠다고 전해집니다.', array['한라산신제','제단','목사','곰솔']::text[], '[{"title": "지역N문화 문화지도(제주)", "url": "https://www.nculture.org/map/cultureMap.do"}]'::jsonb, null, '')
on conflict (id) do update set
  sort_order = excluded.sort_order, title = excluded.title, kind = excluded.kind, hero = excluded.hero, place = excluded.place,
  region = excluded.region, area = excluded.area, summary = excluded.summary, story = excluded.story, keywords = excluded.keywords,
  sources = excluded.sources, caution = excluded.caution;

-- 3) 신 — 문서의 핵심 신화 캐릭터로 바꿉니다 ------------------------------------------
delete from public.myth_gods where id not in ('seolmundae', 'baekjuddo', 'gwenegitdo', 'jacheongbi', 'yeongdeung', 'ilrwe', 'barameutto', 'samseong');
insert into public.myth_gods (id, sort_order, name, role, story, places)
values
  ('seolmundae', 1, '설문대할망', '제주를 만든 거인 창조 여신', '치마폭 흙으로 한라산과 오름을 만들고, 봉우리를 꺾어 백록담을 만들었다고 전해집니다. 명주 백 동에서 한 동이 모자라 육지로 가는 다리를 놓지 못했고, 물장오리에 들어가 한라산신이 되었다고 합니다.', array['한라산·백록담','산방산','물장오리','성산일출봉']::text[]),
  ('baekjuddo', 2, '금백주(백주또)·소천국', '신들의 어머니와 사냥꾼 남편', '농사짓던 금백주는 밭 갈던 소를 잡아먹은 소천국과 살림을 갈랐고, 자손 368명이 제주 마을의 당신이 되었다고 전해집니다.', array['송당리']::text[]),
  ('gwenegitdo', 3, '궤눼깃도', '금백주의 여덟째 아들, 방랑 영웅', '무쇠 석함에 담겨 바다에 버려졌다가 용궁을 거쳐 대장군이 되어 돌아와 김녕의 궤에 자리 잡았다고 전해집니다.', array['김녕리']::text[]),
  ('jacheongbi', 4, '자청비', '농사의 여신', '남장하고 문도령과 공부하다 사랑에 빠졌고, 서천꽃밭의 꽃으로 시련을 넘어 농업신이 되었다고 전해집니다. 일꾼 정수남은 축산신이 되었습니다.', array['월정리(정수남)']::text[]),
  ('yeongdeung', 5, '영등할망', '바다와 바람의 여신', '음력 2월 초하루에 찾아와 보름 동안 바다에 씨를 뿌리고 떠난다고 전해집니다. 몸이 찢겨 머리는 우도, 몸통은 성산에 닿았다고 합니다.', array['우도','성산','한림 수원리']::text[]),
  ('ilrwe', 6, '일뤠할망', '아이의 병을 고치는 용왕의 딸', '남편에게 버림받아 마라도로 귀양 가 일곱 아들을 낳았고, 남편의 첩이 데려와 함께 길렀다고 전해집니다.', array['토산리','마라도']::text[]),
  ('barameutto', 7, '바람웃또·고산국·지산국', '서귀포 세 마을의 신', '언니와 혼인하고 동생과 달아난 바람웃또를 고산국이 쫓아가 화살과 돌로 땅을 나눴고, 그래서 세 마을은 서로 혼인하지 않는다고 전해집니다.', array['서귀동','서홍동','동홍동']::text[]),
  ('samseong', 8, '고·양·부 삼신인', '탐라를 연 세 시조', '땅에서 솟아나 벽랑국 세 공주와 혼인했고, 화살을 쏘아 도읍을 정했다고 전해집니다.', array['삼성혈','삼사석']::text[])
on conflict (id) do update set
  sort_order = excluded.sort_order, name = excluded.name, role = excluded.role, story = excluded.story, places = excluded.places;

-- 4) 패키지 — 문서의 스토리 라인 5개로 바꿉니다(예시 상품: 시간대·동선은 아직 검토 전, 가격도 예시) ---------
delete from public.myth_packages where id not in ('seolmundae', 'songdang', 'yeongdeung', 'dragon', 'pork');
insert into public.myth_packages (id, sort_order, title, myth, nights, price, summary, season, days)
values
  ('seolmundae', 1, '설문대할망의 섬 만들기', '설문대할망', 2, 389000, '거인 여신의 몸이 닿은 자리를 따라 섬 한 바퀴를 돕니다.', null, '[{"day": 1, "title": "한라산에서 시작", "stops": [{"time": "오전", "place": "한라산 영실", "story": "어머니를 그리다 바위가 된 오백 아들"}, {"time": "오후", "place": "고근산·범섬", "story": "할망이 걸터앉아 다리를 뻗은 산"}]}, {"day": 2, "title": "던져진 봉우리", "stops": [{"time": "오전", "place": "산방산", "story": "한라산 꼭대기를 뽑아 던진 산"}, {"time": "오후", "place": "마라도", "story": "할망의 다리가 닿은 섬(배 타기)"}]}, {"day": 3, "title": "빨래판과 등잔", "stops": [{"time": "오전", "place": "두럭산(김녕 앞바다)", "story": "보름에만 드러나는 할망의 빨래판"}, {"time": "오후", "place": "성산일출봉", "story": "할망이 등잔을 올린 등경돌"}]}]'::jsonb),
  ('songdang', 2, '송당 신들의 가계도', '금백주·소천국', 1, 249000, '368명 마을 신들의 족보를 따라가는 ''신들의 고향'' 여행입니다.', null, '[{"day": 1, "title": "신들의 고향", "stops": [{"time": "오전", "place": "송당리", "story": "신들의 어머니 금백주와 소천국"}, {"time": "오후", "place": "덕천리 본향당", "story": "첫째 아들 문국성(바깥에서 설명)"}, {"time": "저녁", "place": "김녕리 궤", "story": "바다를 건너온 여덟째 아들 궤눼깃도"}]}, {"day": 2, "title": "흩어진 자손들", "stops": [{"time": "오전", "place": "와흘리 본향당", "story": "쫓겨난 여신 서정승따님애기(바깥에서 설명)"}, {"time": "오후", "place": "토산리", "story": "용왕의 딸 일뤠할망(바깥에서 설명)"}]}]'::jsonb),
  ('yeongdeung', 3, '바다의 여신들', '영등할망', 2, 359000, '해녀 문화와 영등굿을 따라가는 바다의 여신 여행입니다.', '음력 2월 한정', '[{"day": 1, "title": "여신의 몸이 닿은 곳", "stops": [{"time": "오전", "place": "우도", "story": "영등할망의 머리가 닿은 섬"}, {"time": "오후", "place": "성산일출봉", "story": "몸통이 닿은 자리"}]}, {"day": 2, "title": "해녀와 용궁", "stops": [{"time": "오전", "place": "김녕리", "story": "해녀의 안전을 비는 잠수굿"}, {"time": "오후", "place": "용궁올레(신천·신풍)", "story": "남해용궁으로 들어가는 대문"}]}, {"day": 3, "title": "섬 끝의 수호신", "stops": [{"time": "오전", "place": "마라도", "story": "해녀를 지키는 애기업개 할망(배 타기)"}]}]'::jsonb),
  ('dragon', 4, '용과 백마', '용과 백마', 0, 89000, '용담동에 모인 용과 백마 이야기를 반나절에 걷고, 오후에 서쪽으로 갑니다.', null, '[{"day": 1, "title": "용의 마을 용담", "stops": [{"time": "오전", "place": "용연(용담동)", "story": "목숨을 건 굿으로 비를 부른 곳"}, {"time": "오전", "place": "용두암", "story": "용이 되지 못한 백마, 구슬을 훔친 용"}, {"time": "오후", "place": "말머리(용담동)", "story": "주인을 따라 바다로 뛰어든 백마"}, {"time": "오후", "place": "군산(안덕 창천)", "story": "용왕 아들이 하룻밤에 솟게 한 산"}]}]'::jsonb),
  ('pork', 5, '돼지고기 금기와 제주 음식', '제주의 여신들', 1, 229000, '''왜 여신은 돼지고기 때문에 쫓겨났을까''를 흑돼지 식사와 함께 풀어 봅니다.', null, '[{"day": 1, "title": "쫓겨난 여신들", "stops": [{"time": "오전", "place": "와흘리 본향당", "story": "돼지고기 냄새로 쫓겨난 서정승따님애기(바깥에서 설명)"}, {"time": "오후", "place": "김녕리 궤", "story": "돼지를 통째로 바치는 돗제"}, {"time": "저녁", "place": "흑돼지 식사", "story": "금기와 잔치, 두 얼굴의 돼지고기"}]}, {"day": 2, "title": "남편을 쫓아낸 여신", "stops": [{"time": "오전", "place": "상귀리 황다리궤당(애월)", "story": "술과 돼지고기 냄새 나는 남편을 쫓아낸 송씨할망"}, {"time": "오후", "place": "강정 새당", "story": "돼지고기 때문에 쫓겨난 새당할망"}]}]'::jsonb)
on conflict (id) do update set
  sort_order = excluded.sort_order, title = excluded.title, myth = excluded.myth, nights = excluded.nights,
  price = excluded.price, summary = excluded.summary, season = excluded.season, days = excluded.days;

-- ======================================================================
-- >>> supabase/seed_myth_images.sql
-- ======================================================================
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

-- ======================================================================
-- >>> 확인: 아래 결과가 SQL Editor 에 표로 나옵니다 (약 69 · 8 · 5)
-- ======================================================================
select 'myth_stories' as 표, count(*) as 건수 from public.myth_stories
union all select 'myth_gods', count(*) from public.myth_gods
union all select 'myth_packages', count(*) from public.myth_packages;
