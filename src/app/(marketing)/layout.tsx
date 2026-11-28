import type { ReactNode } from "react";
import { PublicShell } from "@/components/layout/public-shell";

// 사이드바 없는 공개 페이지(메인). 헤더와 푸터 사이에 본문을 둔다.
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
