import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { UsersTable } from "@/components/features/users-table";
import { PageContainer } from "@/components/layout/page-container";

export const metadata: Metadata = {
  title: "사용자 목록",
};

export default function UsersPage() {
  return (
    <PageContainer size="lg">
      <PageHeader
        title="사용자 목록"
        description="백엔드 /api/v1/users 응답을 보여 줍니다. 백엔드에 연결할 수 없으면 샘플 데이터가 표시됩니다."
      />
      <UsersTable />
    </PageContainer>
  );
}
