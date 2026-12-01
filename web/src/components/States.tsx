"use client";

// 로딩 · 빈 결과 · 오류 — 모든 화면이 같은 모양으로 상태를 보여 주도록 모았습니다.
import { CloudOff, Loader2, SearchX } from "lucide-react";
import { useLang } from "@/hooks/useLang";

export function Loading({ text }: { text?: string }) {
  const { t } = useLang();
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-16 text-muted">
      <Loader2 className="animate-spin" size={20} aria-hidden="true" />
      {text ?? t.loading}
    </div>
  );
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-16 text-center">
      <SearchX size={32} className="text-muted" aria-hidden="true" />
      <p className="font-semibold">{title}</p>
      {hint && <p className="text-sm text-muted">{hint}</p>}
    </div>
  );
}

// 서버가 꺼져 있거나 오류로 답했을 때. "다시 시도"를 누르면 다시 받아 옵니다.
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { t } = useLang();
  return (
    <div role="alert" className="flex flex-col items-center gap-3 py-16 text-center">
      <CloudOff size={32} className="text-muted" aria-hidden="true" />
      <p className="font-semibold">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-pill border border-line bg-surface px-5 py-2 text-sm font-semibold hover:bg-sand"
        >
          {t.retry}
        </button>
      )}
    </div>
  );
}
