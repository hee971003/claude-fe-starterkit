"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig, type NavItem } from "@/config/site";
import { cn } from "@/lib/utils";

// "/"는 정확히 일치할 때만, 나머지는 하위 경로까지 활성화로 본다.
function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  item,
  isActive,
  onNavigate,
  className,
}: {
  item: NavItem;
  isActive: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted",
        isActive ? "bg-muted text-foreground" : "text-muted-foreground",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-base font-semibold tracking-tight">
          {siteConfig.name}
        </Link>

        <div className="flex items-center gap-1">
          {/* 데스크톱 메뉴 */}
          <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
            {siteConfig.navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isActivePath(pathname, item.href)}
              />
            ))}
          </nav>

          <ThemeToggle />

          {/* 모바일 메뉴 토글 */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="모바일 메뉴"
          className="border-t bg-background px-4 py-2 md:hidden"
        >
          {siteConfig.navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              isActive={isActivePath(pathname, item.href)}
              onNavigate={() => setIsMenuOpen(false)}
              className="w-full"
            />
          ))}
        </nav>
      )}
    </header>
  );
}
