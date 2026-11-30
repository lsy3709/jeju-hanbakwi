// 스크롤 위치로 "지금 보고 있는 구역"을 고르는 순수 함수.
// 화면 없이 테스트하려고 DOM 을 읽는 부분(컴포넌트)과 나눴습니다.

/**
 * 각 구역의 화면 기준 위쪽 좌표(tops)와 기준선(line, 보통 화면 높이의 절반)을 받아
 * 기준선을 이미 지나간 구역 중 마지막 것의 번호를 돌려줍니다.
 * 아무 구역도 기준선에 닿지 않았으면 0(첫 구역), 구역이 없으면 -1.
 */
export function currentSectionIndex(tops: number[], line: number): number {
  if (tops.length === 0) return -1;
  let current = 0;
  tops.forEach((top, i) => {
    if (top <= line) current = i;
  });
  return current;
}
