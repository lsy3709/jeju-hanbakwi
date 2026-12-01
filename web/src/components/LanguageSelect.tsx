"use client";

// 머리말 오른쪽 언어 선택.
// 보이는 것은 지구 아이콘 + 언어 이름(좁은 화면은 KO·EN 같은 짧은 코드)이고,
// 그 위에 투명한 브라우저 기본 선택 상자(select)를 덮어 둡니다.
// → 좁은 머리말에도 들어가고, 키보드·화면 읽기 프로그램·휴대폰 선택 창은 브라우저가 알아서 처리합니다.
import { Globe } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { LANGS, parseLang } from "@/lib/i18n";

export function LanguageSelect() {
  const { lang, setLang, t } = useLang();
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <label className="relative flex items-center gap-1.5 rounded-pill px-2 py-1.5 text-sm font-medium text-muted has-focus-visible:outline-3 has-focus-visible:outline-secondary hover:bg-ink/5 hover:text-ink md:px-3">
      <Globe size={16} aria-hidden />
      <span aria-hidden className="uppercase md:hidden">
        {current.code}
      </span>
      <span aria-hidden className="hidden md:inline">
        {current.label}
      </span>
      <select
        value={lang}
        onChange={(event) => setLang(parseLang(event.target.value))}
        aria-label={t.language}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code} lang={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );
}
