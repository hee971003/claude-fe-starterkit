import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { UsersTable } from "@/components/features/users-table";

export const metadata: Metadata = {
  title: "테이블 예제",
};

export default function TableExamplePage() {
  return (
    <PageContainer size="lg">
      <PageHeader
        title="테이블"
        description="검색(디바운스), 열 정렬, 페이지네이션, 행 작업 메뉴를 한 화면에서 보여 줍니다. 데이터는 useUsers 훅으로 가져옵니다."
      />
      <UsersTable />
    </PageContainer>
  );
}
