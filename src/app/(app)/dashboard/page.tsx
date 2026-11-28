import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { DashboardOverview } from "@/components/features/dashboard-overview";

export const metadata: Metadata = {
  title: "대시보드",
};

export default function DashboardPage() {
  return (
    <PageContainer size="lg">
      <PageHeader
        title="대시보드"
        description="백엔드 /api/v1/dashboard/summary 응답을 보여 줍니다. 백엔드에 연결할 수 없으면 샘플 데이터가 표시됩니다."
      />
      <DashboardOverview />
    </PageContainer>
  );
}
