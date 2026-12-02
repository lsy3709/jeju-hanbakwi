import 'package:flutter/foundation.dart';

import '../api/api_client.dart';
import '../models/myth.dart';
import '../myth_logic.dart';
import 'safe_notifier.dart';

/// 탐색 화면의 상태: 제주의 설화를 한 번 받아 두고, 지역 권역과 검색어로 걸러 보여 줍니다.
/// (웹 탐색처럼 서버에서 이야기 전부를 받아 화면에서 거릅니다 — 지역·검색을 바꿔도 다시 부르지 않습니다.)
/// 위젯을 쓰지 않으므로 화면 없이 단위 테스트할 수 있습니다.
class ExploreController extends ChangeNotifier with SafeNotifier {
  ExploreController({required this.api});

  final ApiClient api;

  // ---- 받은 데이터 ----
  List<MythStory> _stories = const [];
  bool loading = true;
  String? error;
  int _seq = 0; // 요청 번호. 빠른 재요청 때 늦게 온 옛 응답이 덮어쓰지 못하게.

  // ---- 거르는 조건 ----
  String query = '';
  String? region; // null = 아무 지역도 안 고름(전체)

  /// 지역 → 검색어 순으로 거른, 화면에 보일 이야기.
  List<MythStory> get visible => searchStories(storiesByRegion(_stories, region), query);

  /// 화면이 처음 열릴 때: 설화를 한 번 받아 둡니다.
  Future<void> load() async {
    final mine = ++_seq;
    loading = true;
    error = null;
    notifyListeners();
    try {
      final value = await api.getMythStories();
      if (isDisposed || mine != _seq) return;
      _stories = value;
    } on ApiException catch (e) {
      if (isDisposed || mine != _seq) return;
      error = e.message;
    }
    loading = false;
    notifyListeners();
  }

  // ---- 조건 바꾸기: 서버를 다시 부르지 않고 화면만 다시 거릅니다 ----

  void search(String text) {
    query = text;
    notifyListeners();
  }

  /// 같은 지역을 다시 누르면 선택을 풀어 전체를 보여 줍니다(null).
  void setRegion(String? value) {
    region = value;
    notifyListeners();
  }

  /// 홈에서 "이 조건으로 찾아 줘" 하고 보낸 요청(검색어 · 지역)을 받아 화면을 거릅니다.
  void applyRequest({String? q, String? region}) {
    query = q ?? '';
    this.region = region;
    notifyListeners();
  }
}
