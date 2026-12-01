"use client";

// 머리말 오른쪽 언어 선택.
// 브라우저 기본 선택 상자는 펼친 목록 모양을 바꿀 수 없어서, 화면 디자인(둥근 카드·알약)에 맞춘 목록을 직접 만들었습니다.
// 보이는 것은 지구 아이콘 + 언어 이름(좁은 화면은 KO·EN 같은 짧은 코드)이고, 누르면 둥근 카드에 언어 목록이 펼쳐집니다.
// 키보드: ↑↓ 로 옮기고 Enter·Space 로 고르기, Esc 로 닫기. 바깥을 누르거나 Tab 으로 벗어나도 닫힙니다.
import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { LANGS, type Lang } from "@/lib/i18n";

export function LanguageSelect() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  // 키보드로 가리키고 있는 언어(목록을 열 때 지금 언어에서 시작)
  const [focused, setFocused] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const currentIndex = Math.max(
    0,
    LANGS.findIndex((l) => l.code === lang),
  );
  const current = LANGS[currentIndex];

  // 펼치면 목록에 초점을 옮겨 키보드로 바로 고를 수 있게 하고, 바깥을 누르면 닫습니다.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openMenu() {
    setFocused(currentIndex);
    setOpen(true);
  }

  function choose(code: Lang) {
    setLang(code);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onListKeyDown(event: React.KeyboardEvent) {
    const last = LANGS.length - 1;
    if (event.key === "ArrowDown") setFocused((i) => (i >= last ? 0 : i + 1));
    else if (event.key === "ArrowUp") setFocused((i) => (i <= 0 ? last : i - 1));
    else if (event.key === "Home") setFocused(0);
    else if (event.key === "End") setFocused(last);
    else if (event.key === "Enter" || event.key === " ") choose(LANGS[focused].code);
    else if (event.key === "Escape") {
      setOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
      return; // Tab 은 원래대로 다음 칸으로 넘어가게 둡니다.
    } else return;
    event.preventDefault();
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openMenu();
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t.language}: ${current.label}`}
        className={`flex items-center gap-1.5 rounded-pill px-2 py-1.5 text-sm font-medium transition-colors md:px-3 ${
          open ? "bg-ink/5 text-ink" : "text-muted hover:bg-ink/5 hover:text-ink"
        }`}
      >
        <Globe size={16} aria-hidden />
        <span aria-hidden className="uppercase md:hidden">
          {current.code}
        </span>
        <span aria-hidden className="hidden md:inline">
          {current.label}
        </span>
        <ChevronDown
          size={14}
          aria-hidden
          className={`hidden transition-transform md:block ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={t.language}
          aria-activedescendant={`${listId}-${LANGS[focused].code}`}
          onKeyDown={onListKeyDown}
          className="absolute right-0 top-full z-40 mt-2 w-44 origin-top-right rounded-[20px] bg-surface p-1.5 shadow-xl shadow-ink/10 ring-1 ring-line outline-none motion-safe:animate-pop"
        >
          {LANGS.map((l, i) => {
            const selected = l.code === lang;
            return (
              <li
                key={l.code}
                id={`${listId}-${l.code}`}
                role="option"
                aria-selected={selected}
                lang={l.code}
                onClick={() => choose(l.code)}
                onPointerMove={() => setFocused(i)}
                className={`flex cursor-pointer items-center justify-between rounded-pill px-4 py-2.5 text-sm ${
                  i === focused ? "bg-sand" : ""
                } ${selected ? "font-bold text-ink" : "font-medium text-muted"}`}
              >
                {l.label}
                {selected && <Check size={16} className="text-primary" aria-hidden />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
