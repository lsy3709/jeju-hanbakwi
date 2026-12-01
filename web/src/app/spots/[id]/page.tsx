"use client";

// 상세: 큰 사진 → 분류·지역 → 제목 → 한 줄 소개 → 태그 → 실내/실외 → 소개 글 → 주소
import Link from "next/link";
import { useParams } from "next/navigation";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SpotImage } from "@/components/SpotImage";
import { IndoorBadge } from "@/components/SpotCard";
import { Empty } from "@/components/States";
import { useLang } from "@/hooks/useLang";
import { buildQuery } from "@/lib/format";
import { themeLabel } from "@/lib/i18n";
import { getSpot } from "@/lib/spots";

export default function SpotDetailPage() {
  const params = useParams<{ id: string }>();
  const { lang, t } = useLang();
  // 임시 데이터에서 찾습니다. (3일차에 서버에 물어보는 것으로 바뀝니다)
  const spot = getSpot(params.id);

  if (!spot) {
    return <Empty title={t.notFoundTitle} hint={t.notFoundHint} />;
  }

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      {/* 화면을 열면 사진 → 제목 → 소개가 차례로 올라옵니다. */}
      <Reveal intro>
        <SpotImage imageUrl={spot.image_url} title={spot.title} tags={spot.theme_tags} className="aspect-16/9 w-full rounded-[28px]" />
      </Reveal>

      <div className="flex items-center gap-2 text-sm text-muted">
        <span>{spot.category}</span>
        <span aria-hidden="true">·</span>
        <span>{spot.area}</span>
        <IndoorBadge indoor={spot.indoor} />
      </div>

      <Reveal intro delay={150} className="space-y-2">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">{spot.title}</h1>
        <p className="text-lg text-muted">{spot.one_liner}</p>
      </Reveal>

      {spot.theme_tags.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="테마 태그">
          {spot.theme_tags.map((tag) => (
            <li key={tag}>
              <Link
                // 탐색은 테마 대신 지역·검색으로 거르므로, 태그를 검색어로 넘겨 관련 설화를 찾게 합니다.
                href={`/explore${buildQuery({ q: tag })}`}
                className="rounded-pill bg-teal-50 px-3 py-1 text-sm font-medium text-secondary hover:underline"
              >
                #{themeLabel(lang, tag)}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Reveal intro delay={300}>
        <p className="whitespace-pre-line leading-relaxed">{spot.overview}</p>
      </Reveal>

      <p className="flex items-start gap-2 text-sm text-muted">
        <MapPin size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
        {spot.address}
      </p>
    </article>
  );
}
