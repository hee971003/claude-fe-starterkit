import { House, LayoutGrid, type LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

// 사이트 전역 설정. 프로젝트에 맞게 이름과 메뉴를 수정하세요.
export const siteConfig = {
  name: "Starter Kit",
  description: "Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui 기반 웹 스타터 킷",
  navItems: [
    { href: "/", label: "홈", icon: House },
    { href: "/examples", label: "예제", icon: LayoutGrid },
  ] satisfies NavItem[],
};
