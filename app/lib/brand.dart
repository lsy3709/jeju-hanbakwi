/// 서비스 이름과 화면 문구. 수강생이 자기 서비스로 바꿀 때 여기만 고치면 됩니다.
class Brand {
  // 서비스 이름·문구는 웹(web/src/lib/brand.ts)의 BRAND 와 같게 맞춥니다.
  static const String name = '제주섬 설화 이야기';
  static const String tagline = '나만의 제주 여행 길잡이';
  static const String greeting = '어디로 한 바퀴 돌까요?';
  static const String description = '취향에 맞는 제주 관광지를 찾아볼 수 있어요.';
  static const String searchHint = '가고 싶은 곳, 하고 싶은 것을 검색해 보세요';
  static const String regionsTitle = '지역으로 찾기';
  static const String recommendedTitle = '지금 가기 좋은 곳';
  // 홈의 신화 여행 입구(검정 배너). 제목·설명·버튼 문구는 신화 화면과 같게 MythText 를 씁니다.
  static const String mythBannerEyebrow = '신화 여행';
  static const String aiCardTitle = 'AI에게 일정 맡기기';
  static const String aiCardBody = '누구와, 며칠, 어떤 여행인지만 알려 주세요.\n하루하루 코스를 짜 드려요.';
  static const String loginNeedTitle = '로그인이 필요해요';
  static const String loginNeedBody = '찜하기와 일정 저장은 로그인 후에 쓸 수 있어요.\n"내 여행" 탭에서 구글로 로그인해 주세요.';
  static const String loginNotReady = '로그인 설정이 아직 없어요';
}
