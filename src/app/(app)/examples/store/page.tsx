import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { Counter } from "@/components/features/counter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "전역 상태 예제",
};

export default function StoreExamplePage() {
  return (
    <PageContainer size="sm">
      <PageHeader
        title="전역 상태"
        description="Zustand 스토어로 여러 컴포넌트가 같은 상태를 공유하는 예시입니다. 스토어는 src/store에 있습니다."
      />
      <Card>
        <CardHeader>
          <CardTitle>카운터</CardTitle>
          <CardDescription>버튼으로 값을 바꾸고 새로고침하면 초기화됩니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Counter />
        </CardContent>
      </Card>
    </PageContainer>
  );
}
