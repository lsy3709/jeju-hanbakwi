import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:jeju_hanbakwi/app.dart';
import 'package:jeju_hanbakwi/auth/auth_service.dart';
import 'package:jeju_hanbakwi/models/spot.dart';

import 'support.dart';

/// 좁은 폰 화면(하단 탭 레이아웃)으로 앱을 띄웁니다.
Future<void> pumpApp(WidgetTester tester, FakeApi api) async {
  tester.view.physicalSize = const Size(400, 900);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(JejuApp(api: api, auth: AuthService.disabled()));
  await tester.pumpAndSettle();
}

List<Spot> sampleSpots(int n) => [
  for (var i = 1; i <= n; i++) Spot.fromJson(spotJson(id: i, title: '관광지 $i', indoor: true)),
];

void main() {
  // ---- 홈 ----

  testWidgets('홈: 인사·설명·지역으로 찾기·추천 카드가 보인다', (tester) async {
    final api = FakeApi(spots: sampleSpots(3), rainy: false);
    await pumpApp(tester, api);

    expect(find.text('나만의 제주 여행 길잡이'), findsOneWidget);
    expect(find.text('어디로 한 바퀴 돌까요?'), findsOneWidget);
    expect(find.text('지역으로 찾기'), findsOneWidget);
    expect(find.text('지금 가기 좋은 곳'), findsOneWidget);
    expect(find.text('관광지 1'), findsOneWidget);
  });

  testWidgets('홈: 신화 여행 배너를 누르면 신화 탭으로 간다', (tester) async {
    final api = FakeApi(spots: sampleSpots(2), rainy: false);
    await pumpApp(tester, api);

    // 신화 탭은 아직 안 보임(홈이 앞에 있음)
    expect(find.text('학습용 샘플 화면'), findsNothing);
    await tester.tap(find.text('신화 여행 둘러보기'));
    await tester.pumpAndSettle();

    expect(find.text('지역으로 찾기'), findsNothing); // 홈을 떠남
    expect(find.text('학습용 샘플 화면'), findsOneWidget); // 신화 탭 첫 화면
  });

  testWidgets('홈: 지역 칩을 누르면 탐색 탭에서 그 권역의 설화만 보여 준다', (tester) async {
    final api = FakeApi(spots: sampleSpots(2), rainy: false);
    await pumpApp(tester, api);

    await tester.tap(find.widgetWithText(ActionChip, '제주시'));
    await tester.pumpAndSettle();

    expect(find.text('용두암 전설'), findsOneWidget); // 제주시 설화
    expect(find.text('성산 본풀이'), findsNothing); // 동부 설화는 빠짐
    expect(find.text('이야기 1개'), findsOneWidget);
  });

  // ---- 탐색(지역별 설화) ----

  testWidgets('탐색: 설화 목록과 개수가 보이고, 지역 칩으로 그 권역만 남는다', (tester) async {
    final api = FakeApi(spots: sampleSpots(1));
    await pumpApp(tester, api);
    await tester.tap(find.text('탐색'));
    await tester.pumpAndSettle();

    expect(find.text('이야기 3개'), findsOneWidget);
    expect(find.text('용두암 전설'), findsOneWidget);

    await tester.tap(find.widgetWithText(ChoiceChip, '동부'));
    await tester.pumpAndSettle();

    expect(find.text('성산 본풀이'), findsOneWidget);
    expect(find.text('용두암 전설'), findsNothing);
    expect(find.text('이야기 1개'), findsOneWidget);
  });

  testWidgets('탐색: 결과가 없으면 안내 문구', (tester) async {
    final api = FakeApi(spots: sampleSpots(1), mythStories: const []);
    await pumpApp(tester, api);

    await tester.tap(find.text('탐색'));
    await tester.pumpAndSettle();
    expect(find.textContaining('찾는 이야기가 없어요'), findsOneWidget);
  });

  testWidgets('탐색: 서버 오류면 안내와 다시 시도 버튼, 누르면 다시 불러온다', (tester) async {
    final api = FakeApi(spots: sampleSpots(1), failSpots: true);
    await pumpApp(tester, api);

    await tester.tap(find.text('탐색'));
    await tester.pumpAndSettle();
    expect(find.textContaining('서버에 연결할 수 없어요'), findsWidgets);

    api.failSpots = false;
    await tester.tap(find.text('다시 시도').last);
    await tester.pumpAndSettle();
    expect(find.text('용두암 전설'), findsOneWidget);
  });

  testWidgets('탐색: 설화 카드를 누르면 상세 화면에서 본문 전체가 보인다', (tester) async {
    final api = FakeApi(spots: sampleSpots(1));
    await pumpApp(tester, api);
    await tester.tap(find.text('탐색'));
    await tester.pumpAndSettle();

    // 목록 카드에는 요약만 있고 본문은 없습니다(본문은 상세에서 봅니다).
    expect(find.text('yongduam 본문'), findsNothing);
    await tester.tap(find.text('이야기 보기').first);
    await tester.pumpAndSettle();

    // 상세로 가면 본문 전체와 제목이 보입니다.
    expect(find.text('yongduam 본문'), findsOneWidget);
    expect(find.text('용두암 전설'), findsOneWidget);
  });

  // ---- 그 밖의 탭 ----

  testWidgets('내 여행: Supabase 설정이 없으면 안내 문구(앱이 죽지 않음)', (tester) async {
    final api = FakeApi(spots: sampleSpots(1));
    await pumpApp(tester, api);

    await tester.tap(find.text('내 여행'));
    await tester.pumpAndSettle();
    expect(find.text('로그인 설정이 아직 없어요'), findsOneWidget);
  });

  testWidgets('넓은 화면(웹): 왼쪽 메뉴가 보이고 홈·탐색이 깨지지 않는다', (tester) async {
    tester.view.physicalSize = const Size(1280, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final api = FakeApi(spots: sampleSpots(6), rainy: false);
    await tester.pumpWidget(JejuApp(api: api, auth: AuthService.disabled()));
    await tester.pumpAndSettle();

    expect(find.byType(NavigationRail), findsOneWidget);
    expect(find.byType(NavigationBar), findsNothing);
    await tester.tap(find.text('탐색'));
    await tester.pumpAndSettle();
    expect(find.text('이야기 3개'), findsOneWidget);
  });

  testWidgets('플래너: 글을 쓰고 "일정 짜기"를 누르면 결과가 보이고, 글이 비어 있으면 안내만', (tester) async {
    final api = PlanApi();
    await pumpApp(tester, api);
    await tester.tap(find.text('AI 플래너').last);
    await tester.pumpAndSettle();

    await tester.tap(find.text('일정 짜기'));
    await tester.pump();
    expect(find.text('하고 싶은 여행을 적어 주세요.'), findsOneWidget);
    expect(api.planCalls, isEmpty);

    await tester.enterText(find.byType(TextField), '바다 보고 싶어요');
    await tester.tap(find.text('3일'));
    await tester.tap(find.text('연인'));
    await tester.tap(find.text('일정 짜기'));
    await tester.pumpAndSettle();

    expect(api.planCalls.single, containsPair('message', '바다 보고 싶어요'));
    expect(api.planCalls.single, containsPair('days', 3));
    expect(api.planCalls.single, containsPair('companions', '연인'));
    expect(find.text('추천이에요'), findsOneWidget);
    expect(find.text('내 여행에 저장'), findsOneWidget);
  });
}
