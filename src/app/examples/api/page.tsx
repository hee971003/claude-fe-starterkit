import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { HealthStatusCard } from "@/components/features/health-status-card";

export const metadata: Metadata = {
  title: "API 연동 예제",
};

export default function ApiExamplePage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-8 px-4 py-10 sm:px-6">
      <PageHeader
        title="API 연동"
        description="NEXT_PUBLIC_API_BASE_URL(기본값 http://localhost:8080)의 백엔드를 호출합니다. 백엔드가 꺼져 있으면 오류 메시지가 표시됩니다."
      />
      <HealthStatusCard />
    </main>
  );
}
