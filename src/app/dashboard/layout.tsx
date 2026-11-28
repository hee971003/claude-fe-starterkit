import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

// 대시보드와 예제가 속한 앱 셸. 헤더는 전체 폭으로 두고, 그 아래에 사이드바와 본문을 나란히 둔다.
// 푸터는 본문(SidebarInset) 안에 있어서 본문과 같은 중심에 정렬된다.
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader size="full" />
      <SidebarProvider className="min-h-[calc(100svh-3.5rem)]">
        <AppSidebar />
        <SidebarInset>
          <AppTopbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter />
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
