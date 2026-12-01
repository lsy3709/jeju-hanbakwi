"use client";

// 신화·전설 카드 목록에서 고른 종류(전체·본풀이·전설·민속신앙)와 그에 맞는 이야기 목록을 들고 있습니다.
// 거르는 계산은 lib/myth-stories.ts 의 순수 함수가 하고, 여기서는 "무엇을 골랐는지"만 기억합니다.
import { useMemo, useState } from "react";
import { MYTH_KINDS, storiesByKind, type MythKind, type MythStory } from "@/lib/myth-stories";

export type StoryFilter = MythKind | "전체";

export const STORY_FILTERS: StoryFilter[] = ["전체", ...MYTH_KINDS];

export function useStoryFilter(stories: MythStory[]) {
  const [kind, setKind] = useState<StoryFilter>("전체");
  const visible = useMemo(() => storiesByKind(stories, kind), [stories, kind]);
  return { kind, setKind, visible };
}
