"use client";

// 화면 맨 위에 붙어 있는 머리말. 왼쪽 서비스 이름 · 가운데 메뉴 · 오른쪽 언어 선택.
// 맨 위에서는 바탕·선이 없어 페이지와 하나로 보이고, 조금이라도 내리면 흰 바탕과 아래 선이 생깁니다(토스 첫 화면처럼).
// 좁은 화면(768px 미만)은 가운데 메뉴 대신 메뉴 버튼을 두고 누르면 펼칩니다.
// 높이(h-14 = 56px)를 바꾸면 lib/scroll.ts 의 HEADER_HEIGHT 도 함께 바꿉니다.
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LanguageSelect } from "@/components/LanguageSelect";
import { useLang } from "@/hooks/useLang";
import { useScrolled } from "@/hooks/useScrolled";
import { BRAND_HREF, NAV_ITEMS } from "@/lib/brand";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const { lang, t } = useLang();

  // 화면 읽기 프로그램과 번역기가 지금 언어를 알도록 <html lang> 을 맞춥니다.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // 메뉴를 펼쳤을 때도 경계가 보여야 펼친 목록이 페이지와 섞이지 않습니다.
  const solid = scrolled || open;

  const linkClass = (href: string) =>
    href === pathname ? "font-bold text-ink" : "font-medium text-muted hover:text-ink";

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
        solid ? "border-line bg-surface/90 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      {/* 넓은 화면: 왼쪽·오른쪽 칸을 같은 너비로 두어야 가운데 메뉴가 화면 한가운데에 옵니다.
          좁은 화면: 가운데 메뉴가 없으니 양 끝으로 벌리고, 긴 이름(다른 언어)은 말줄임으로 자릅니다. */}
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-12">
        <Link href={BRAND_HREF} className="min-w-0 justify-self-start truncate font-extrabold text-primary md:text-lg">
          {t.brandName}
        </Link>

        <nav aria-label="주 메뉴" className="hidden gap-10 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-self-end gap-1 md:col-start-3">
          <LanguageSelect />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.menuClose : t.menuOpen}
            className="rounded-pill p-2 text-ink md:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="주 메뉴" className="border-t border-line bg-surface md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className={`block py-3 ${linkClass(item.href)}`}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
