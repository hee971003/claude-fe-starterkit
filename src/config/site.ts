import {
  Blocks,
  FormInput,
  House,
  LayoutDashboard,
  LayoutGrid,
  Layers,
  List,
  Plug,
  Table2,
  type LucideIcon,
} from "lucide-react";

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
    { href: "/examples", label: "예제", icon: LayoutGrid },
  ] satisfies NavItem[],
  // 사이드바(앱 셸)에 노출되는 그룹 메뉴. 모바일에서는 헤더 시트에도 함께 표시된다.
  sidebarGroups: [
    {
      label: "앱",
      items: [{ href: "/dashboard", label: "대시보드", icon: LayoutDashboard }],
    },
    {
      label: "예제",
      items: [
        { href: "/examples/showcase", label: "컴포넌트", icon: Blocks },
        { href: "/examples/form", label: "폼 검증", icon: FormInput },
        { href: "/examples/table", label: "테이블", icon: Table2 },
        { href: "/examples/list", label: "리스트", icon: List },
        { href: "/examples/store", label: "전역 상태", icon: Layers },
        { href: "/examples/api", label: "API 연동", icon: Plug },
      ],
    },
  ] satisfies NavGroup[],
};
