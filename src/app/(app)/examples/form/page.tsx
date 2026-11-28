import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { ContactForm } from "@/components/features/contact-form";
import { SettingsForm } from "@/components/features/settings-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "폼 검증 예제",
};

export default function FormExamplePage() {
  return (
    <PageContainer size="sm">
      <PageHeader
        title="폼 검증"
        description="React Hook Form과 Zod 스키마로 입력값을 검증합니다. 스키마는 src/lib/validations에 있습니다."
      />
      <Card>
        <CardHeader>
          <CardTitle>문의 하기</CardTitle>
          <CardDescription>입력 규칙을 어기면 필드 아래에 오류가 표시됩니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>설정 폼</CardTitle>
          <CardDescription>Select, Checkbox, Switch를 같은 방식으로 연결한 예시입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm />
        </CardContent>
      </Card>
    </PageContainer>
  );
}
