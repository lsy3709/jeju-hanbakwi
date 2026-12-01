"use client";

// 화면 맨 위에 붙어 있는 머리말. 왼쪽 서비스 이름(→ 홈) · 가운데 메뉴(탐색 · 신화 여행) · 오른쪽 언어 선택.
// 메뉴가 두 개뿐이라 좁은 화면에서도 접지 않고 늘 펼쳐 보여 줍니다(한 번에 누를 수 있게).
// 맨 위에서는 바탕·선이 없어 페이지와 하나로 보이고, 조금이라도 내리면 흰 바탕과 아래 선이 생깁니다(토스 첫 화면처럼).
// 높이(h-14 = 56px)를 바꾸면 lib/scroll.ts 의 HEADER_HEIGHT 도 함께 바꿉니다.
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSelect } from "@/components/LanguageSelect";
import { useLang } from "@/hooks/useLang";
import { useScrolled } from "@/hooks/useScrolled";
import { BRAND_HREF, NAV_ITEMS } from "@/lib/brand";

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const { lang, t } = useLang();

  // 화면 읽기 프로그램과 번역기가 지금 언어를 알도록 <html lang> 을 맞춥니다.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // 상세 화면(/spots/1)처럼 메뉴 아래쪽 주소도 그 메뉴에 있는 것으로 봅니다.
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-surface/90 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      {/* 넓은 화면: 왼쪽·오른쪽 칸을 같은 너비로 두어야 가운데 메뉴가 화면 한가운데에 옵니다.
          좁은 화면: 칸을 나누면 이름이 너무 좁아지므로 차례로 놓고, 긴 이름(다른 언어)은 말줄임으로 자릅니다. */}
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-12">
        <Link href={BRAND_HREF} className="min-w-0 flex-1 truncate font-extrabold text-primary md:text-lg">
          {t.brandName}
        </Link>

        <nav aria-label="주 메뉴" className="flex shrink-0 gap-4 text-sm md:gap-10 md:text-base">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`whitespace-nowrap ${
                isCurrent(item.href) ? "font-bold text-ink" : "font-medium text-muted hover:text-ink"
              }`}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="shrink-0 justify-self-end">
          <LanguageSelect />
        </div>
      </div>
    </header>
  );
}
