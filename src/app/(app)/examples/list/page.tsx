import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { UsersList } from "@/components/features/users-list";

export const metadata: Metadata = {
  title: "리스트 예제",
};

export default function ListExamplePage() {
  return (
    <PageContainer size="md">
      <PageHeader
        title="리스트"
        description="탭으로 상태를 거르고, 아바타와 배지를 조합한 카드 목록입니다. 빈 상태와 로딩 상태도 처리합니다."
      />
      <UsersList />
    </PageContainer>
  );
}
