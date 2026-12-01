"use client";

// 페이지를 조금이라도 내렸는지 알려 줍니다.
// 머리말이 맨 위에서는 바탕과 하나로 보이다가, 내리면 경계(선·바탕)가 생기게 하는 데 씁니다.
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function useScrolled(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > 0,
    () => false,
  );
}
