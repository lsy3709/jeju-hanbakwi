"use client";

// 제주 신화·전설을 사진 카드로 보여 주는 구역. 이야기 목록은 서버에서 받아 넘겨받습니다.
// 위쪽 칩으로 종류(본풀이·전설·민속신앙)를 거르고, 카드의 "이야기 펼치기"를 누르면 줄거리 전체가 보입니다.
// 사진을 못 불러오면 단색 사진 자리(PhotoSlot)로 바꿔서, 사진 하나 때문에 카드가 깨지지 않게 합니다.
import { useState } from "react";
import { MythSection } from "@/components/MythSection";
import { PhotoSlot } from "@/components/PhotoSlot";
import { WordReveal } from "@/components/WordReveal";
import { chip } from "@/components/ui";
import { STORY_FILTERS, useStoryFilter } from "@/hooks/useStoryFilter";
import { MYTH_COPY } from "@/lib/myth-packages";
import { storiesByKind, type MythStory } from "@/lib/myth-stories";

export function MythStories({ stories }: { stories: MythStory[] }) {
  const { kind, setKind, visible } = useStoryFilter(stories);

  return (
    <MythSection id="stories">
      <WordReveal text={MYTH_COPY.storiesTitle} className="text-3xl font-bold leading-snug md:text-5xl" />
      <p className="mt-4 max-w-xl text-muted md:text-lg">{MYTH_COPY.storiesBody}</p>

      <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-1" role="group" aria-label="이야기 종류">
        {STORY_FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={kind === f} onClick={() => setKind(f)} className={chip(kind === f)}>
            {f} {storiesByKind(stories, f).length}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-card bg-sand p-8 text-center text-muted">이 종류의 이야기가 아직 없어요.</p>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((story) => (
            <li key={story.id}>
              <StoryCard story={story} />
            </li>
          ))}
        </ul>
      )}

      <p className="mt-10 text-xs text-muted">{MYTH_COPY.storiesNotice}</p>
    </MythSection>
  );
}

function StoryCard({ story }: { story: MythStory }) {
  const { image } = story;
  // 사진 주소가 없거나 불러오지 못하면 사진 자리로 바꿉니다.
  const [failed, setFailed] = useState(!image.src);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface">
      {failed ? (
        <PhotoSlot label={story.place ?? story.title} className="aspect-4/3" />
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="aspect-4/3 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold text-secondary">
          {story.kind} · {story.hero}
        </p>
        <h3 className="text-lg font-bold">{story.title}</h3>
        <p className="text-sm text-muted">{story.summary}</p>
        {story.place && <p className="text-sm font-medium">장소 · {story.place}</p>}

        <details className="group mt-1">
          <summary className="cursor-pointer text-sm font-semibold text-secondary">이야기 펼치기</summary>
          <p className="mt-2 text-sm leading-relaxed">{story.story}</p>
        </details>

        <p className="mt-auto pt-3 text-[11px] text-muted">
          사진:{" "}
          {image.sourceUrl ? (
            <a href={image.sourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-ink">
              {image.credit || "원본"}
            </a>
          ) : (
            image.credit
          )}
          {image.license && ` · ${image.license}`}
        </p>
      </div>
    </article>
  );
}
