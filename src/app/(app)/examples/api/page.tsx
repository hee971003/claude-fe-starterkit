import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { HealthStatusCard } from "@/components/features/health-status-card";

export const metadata: Metadata = {
  title: "API 연동 예제",
};

export default function ApiExamplePage() {
  return (
    <PageContainer size="sm">
      <PageHeader
        title="API 연동"
        description="NEXT_PUBLIC_API_BASE_URL(기본값 http://localhost:8088)의 백엔드를 호출합니다. 백엔드가 꺼져 있으면 오류 메시지가 표시됩니다."
      />
      <HealthStatusCard />
    </PageContainer>
  );
}
