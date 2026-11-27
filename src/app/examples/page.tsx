import type { Metadata } from "next";
import Link from "next/link";
import { FormInput, Layers, Plug } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "예제",
};

const examples = [
  { href: "/examples/form", icon: FormInput, title: "폼 검증", description: "React Hook Form + Zod 문의 폼" },
  { href: "/examples/store", icon: Layers, title: "전역 상태", description: "Zustand 카운터 스토어" },
  { href: "/examples/api", icon: Plug, title: "API 연동", description: "백엔드 헬스체크 호출 예시" },
];

export default function ExamplesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-10 sm:px-6">
      <PageHeader
        title="예제"
        description="스타터 킷에 포함된 기능별 예제입니다. 각 예제의 코드를 참고해 프로젝트에 맞게 확장하세요."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((example) => {
          const Icon = example.icon;
          return (
            <Link key={example.href} href={example.href} className="group block">
              <Card className="h-full transition-colors group-hover:bg-muted/50">
                <CardHeader>
                  <Icon className="mb-2 size-5 text-muted-foreground" aria-hidden="true" />
                  <CardTitle>{example.title}</CardTitle>
                  <CardDescription>{example.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
