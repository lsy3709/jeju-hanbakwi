// 신화·전설 이야기 카드 한 장. 신화 탭(이야기 목록)과 탐색 화면(지역별 설화)에서 같이 씁니다.
// placeFirst 면 장소 이름을 큰 제목으로, 이야기 제목을 그 아래에 둡니다
//   — 탐색은 "어디에 가면 어떤 설화가 있나"를 보여 주기 때문입니다. (web 의 StoryCard)
// 사진을 못 불러오면 사진 자리(PhotoSlot)로 바꿔서, 사진 하나 때문에 카드가 깨지지 않게 합니다.

import 'package:flutter/material.dart';

import '../models/myth.dart';
import '../myth_logic.dart';
import '../myth_text.dart';
import '../theme.dart';
import 'myth_image.dart';

class StoryCard extends StatelessWidget {
  const StoryCard({super.key, required this.story, this.placeFirst = false, this.regionLabel});

  final MythStory story;

  /// 장소 이름을 큰 제목으로(탐색 화면).
  final bool placeFirst;

  /// 작은 이름표 앞에 붙일 지역 이름(탐색 화면). 없으면 붙이지 않습니다.
  final String? regionLabel;

  @override
  Widget build(BuildContext context) {
    final isAi = story.image.credit == aiImageCredit;
    final showPlaceHeadline = placeFirst && story.place != null;
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppRadius.card),
        border: Border.all(color: AppColors.line),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(
            height: 180,
            width: double.infinity,
            child: MythPhoto.network(story.image.hasImage ? story.image.src : null, label: story.place ?? story.title),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${regionLabel != null ? '$regionLabel · ' : ''}${story.kind} · ${story.hero}',
                  style: const TextStyle(color: AppColors.secondary, fontSize: 13),
                ),
                const SizedBox(height: 4),
                // 특정 장소가 없는 이야기(섬 전체)는 장소 대신 이야기 제목을 큰 제목으로 둡니다.
                if (showPlaceHeadline) ...[
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Padding(
                        padding: EdgeInsets.only(top: 2, right: 6),
                        child: Icon(Icons.place, size: 18, color: AppColors.primary),
                      ),
                      Expanded(
                        child: Text(story.place!,
                            style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: AppColors.ink)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(story.title, style: const TextStyle(fontWeight: FontWeight.w600, color: AppColors.ink)),
                ] else
                  Text(story.title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: AppColors.ink)),
                const SizedBox(height: 8),
                Text(story.summary, style: const TextStyle(fontSize: 14, height: 1.5, color: AppColors.ink)),
                if (story.caution != null) ...[
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(color: AppColors.sand, borderRadius: BorderRadius.circular(10)),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Icon(Icons.info_outline, size: 16, color: AppColors.muted),
                        const SizedBox(width: 6),
                        Expanded(child: Text(story.caution!, style: const TextStyle(color: AppColors.muted, fontSize: 12))),
                      ],
                    ),
                  ),
                ],
                // placeFirst 가 아닐 때만 장소를 본문 아래에 따로 적습니다(제목으로 이미 쓴 경우 중복 방지).
                if (!placeFirst && story.place != null) ...[
                  const SizedBox(height: 10),
                  Text('${MythText.place} · ${story.place}', style: const TextStyle(color: AppColors.muted, fontSize: 13)),
                ],
                const SizedBox(height: 4),
                Theme(
                  // ExpansionTile 의 기본 테두리 선을 없앱니다.
                  data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
                  child: ExpansionTile(
                    tilePadding: EdgeInsets.zero,
                    childrenPadding: const EdgeInsets.only(bottom: 8),
                    title: const Text(MythText.storyOpen, style: TextStyle(color: AppColors.primary, fontSize: 14)),
                    children: [
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Text(story.story, style: const TextStyle(fontSize: 14, height: 1.6, color: AppColors.ink)),
                      ),
                    ],
                  ),
                ),
                _StorySources(story: story, isAi: isAi),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 출처(이야기) · 사진 출처. 사진이 없는 이야기(사진 자리)는 사진 줄을 숨깁니다.
class _StorySources extends StatelessWidget {
  const _StorySources({required this.story, required this.isAi});
  final MythStory story;
  final bool isAi;

  @override
  Widget build(BuildContext context) {
    final photoLine = isAi
        ? MythText.aiImage
        : (story.image.credit.isNotEmpty
            ? '${MythText.photo}: ${story.image.credit}${story.image.license.isNotEmpty ? ' · ${story.image.license}' : ''}'
            : null);
    if (story.sources.isEmpty && photoLine == null) return const SizedBox.shrink();
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (story.sources.isNotEmpty)
            Text(
              '${MythText.sourcesLabel}: ${story.sources.map((s) => s.title).join(' · ')}',
              style: const TextStyle(color: AppColors.muted, fontSize: 11),
            ),
          if (photoLine != null)
            Text(photoLine, style: const TextStyle(color: AppColors.muted, fontSize: 11)),
        ],
      ),
    );
  }
}
