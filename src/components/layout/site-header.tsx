"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Logo } from "@/components/common/logo";
import { Container, type ContainerSize } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { isActivePath, NavLink } from "@/components/layout/nav-link";
import { siteConfig } from "@/config/site";

type SiteHeaderProps = {
  // 공개 페이지는 lg, 사이드바 셸은 full로 두어 로고가 사이드바 위에 오게 한다.
  size?: ContainerSize;
};

// 상단 헤더. lg(1024px) 이상은 메뉴를 바로 보여 주고, 그 미만은 MobileNav 시트로 연다.
export function SiteHeader({ size = "lg" }: SiteHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <Container size={size} className="flex h-14 items-center justify-between">
        <Logo />

        <div className="flex items-center gap-1">
          <nav aria-label="주요 메뉴" className="hidden items-center gap-1 lg:flex">
            {siteConfig.navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                isActive={isActivePath(pathname, item.href)}
              />
            ))}
          </nav>

          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
