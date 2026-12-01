// 여러 화면에서 반복해서 쓰는 Tailwind 클래스 묶음. 버튼·칩 모양을 바꾸려면 여기만 고치세요.

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const btnPrimary = `${base} bg-primary text-white hover:bg-primary-dark`;
export const btnOutline = `${base} border border-line bg-surface text-ink hover:bg-sand`;

/** 칩(테마·필터 선택). selected 면 주황색으로 채워집니다. */
export function chip(selected: boolean) {
  return `inline-flex shrink-0 items-center rounded-pill border px-4 py-2 text-sm font-medium transition-colors ${
    selected
      ? "border-primary bg-primary text-white"
      : "border-line bg-surface text-ink hover:border-primary"
  }`;
}

// 카드는 테두리 없이 흰 카드와 모래색 바탕의 차이로만 나눕니다(신화 여행 화면과 같은 방식).
export const card = "rounded-card bg-surface";
/** 누를 수 있는 카드: 마우스를 올리면 살짝 떠오릅니다(움직임 줄이기 설정이면 그림자만). */
export const cardLink = `${card} shadow-sm transition hover:shadow-lg motion-safe:hover:-translate-y-1`;
export const inputClass =
  "w-full rounded-pill border border-line bg-surface px-4 py-2.5 text-sm placeholder:text-muted";
