import { House, LayoutDashboard, type LucideIcon, Users } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

// 사이트 전역 설정. 프로젝트에 맞게 이름과 메뉴를 수정하세요.
export const siteConfig = {
  name: "side_project",
  description: "Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui 기반 웹 스타터 킷",
  // 헤더(데스크톱/모바일 메뉴)에 노출되는 최상위 메뉴
  navItems: [
    { href: "/", label: "홈", icon: House },
    { href: "/dashboard", label: "대시보드", icon: LayoutDashboard },
  ] satisfies NavItem[],
  // 사이드바(앱 셸)에 노출되는 그룹 메뉴. 모바일에서는 헤더 시트에도 함께 표시된다.
  sidebarGroups: [
    {
      label: "앱",
      items: [
        { href: "/dashboard", label: "대시보드", icon: LayoutDashboard },
        { href: "/dashboard/users", label: "사용자 목록", icon: Users },
      ],
    },
  ] satisfies NavGroup[],
};
