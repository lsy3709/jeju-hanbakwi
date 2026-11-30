"use client";

// 화면 맨 위에 붙어 있는 머리말.
// 넓은 화면(768px 이상)은 메뉴를 펼쳐 보여 주고, 좁은 화면은 메뉴 버튼 하나만 두고 누르면 펼칩니다.
// 높이(h-14 = 56px)를 바꾸면 lib/scroll.ts 의 HEADER_HEIGHT 도 함께 바꿉니다.
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_ITEMS } from "@/lib/brand";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) =>
    href === pathname ? "font-bold text-ink" : "font-medium text-muted hover:text-ink";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 lg:px-12">
        <Link href="/" className="text-lg font-extrabold text-primary">
          {BRAND.name}
        </Link>

        <nav aria-label="주 메뉴" className="hidden gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          className="rounded-pill p-2 text-ink md:hidden"
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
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
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
