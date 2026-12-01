// 구역 머리: 작은 회색 이름표 → 크고 굵은 제목 → 회색 설명.
// 신화 여행 화면의 제목 크기·간격을 홈·탐색에서도 똑같이 쓰려고 하나로 모았습니다.
// level 1 은 화면 제목(h1, 가장 큼), level 2 는 화면 안 구역 제목(h2)입니다.

type Props = {
  eyebrow?: string;
  title: string;
  body?: string;
  level?: 1 | 2;
  className?: string;
};

const TITLE = {
  1: "text-4xl font-bold leading-tight md:text-6xl",
  2: "text-2xl font-bold leading-snug md:text-4xl",
};

export function SectionHeading({ eyebrow, title, body, level = 2, className = "" }: Props) {
  const Title = level === 1 ? "h1" : "h2";
  return (
    <div className={`space-y-3 ${className}`}>
      {eyebrow && <p className="text-sm font-semibold text-muted">{eyebrow}</p>}
      <Title className={TITLE[level]}>{title}</Title>
      {body && <p className="max-w-xl whitespace-pre-line text-muted md:text-lg">{body}</p>}
    </div>
  );
}
