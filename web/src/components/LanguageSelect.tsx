"use client";

// 머리말 오른쪽 언어 선택. 브라우저 기본 선택 상자(select)를 써서
// 키보드·화면 읽기 프로그램·휴대폰에서 따로 손대지 않아도 잘 동작하게 했습니다.
import { Globe } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { LANGS, parseLang } from "@/lib/i18n";

export function LanguageSelect() {
  const { lang, setLang, t } = useLang();

  return (
    <label className="relative flex items-center gap-1.5 rounded-pill px-2 py-1.5 text-sm md:px-3 font-medium text-muted hover:bg-ink/5 hover:text-ink">
      <Globe size={16} aria-hidden />
      <span className="sr-only">{t.language}</span>
      <select
        value={lang}
        onChange={(event) => setLang(parseLang(event.target.value))}
        className="cursor-pointer appearance-none bg-transparent pr-1 outline-none"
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
