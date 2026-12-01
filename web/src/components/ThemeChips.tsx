"use client";

// 선택 칩 가로 스크롤(테마·지역). 주소에는 한국어 값을 쓰고, 칩에는 labelOf 로 고른 언어의 이름을 보여 줍니다.
// selected 가 있으면 그 칩이 주황색으로 표시됩니다.
import { useLang } from "@/hooks/useLang";
import { themeLabel } from "@/lib/i18n";
import { chip } from "./ui";

type Props = {
  themes: readonly string[];
  selected?: string;
  onSelect: (theme: string) => void;
  /** 보이는 이름. 주지 않으면 테마 이름 번역을 씁니다. */
  labelOf?: (value: string) => string;
  ariaLabel?: string;
};

export function ThemeChips({ themes, selected, onSelect, labelOf, ariaLabel }: Props) {
  const { lang, t } = useLang();
  const label = labelOf ?? ((theme: string) => themeLabel(lang, theme));

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1" role="group" aria-label={ariaLabel ?? t.themesTitle}>
      {themes.map((theme) => (
        <button
          key={theme}
          type="button"
          aria-pressed={selected === theme}
          // 이미 선택된 칩을 다시 누르면 선택이 풀립니다(빈 글자 전달)
          onClick={() => onSelect(selected === theme ? "" : theme)}
          className={chip(selected === theme)}
        >
          {label(theme)}
        </button>
      ))}
    </div>
  );
}
