import type { Metadata } from "next";
import Link from "next/link";
import {
  Blocks,
  FormInput,
  Layers,
  List,
  Plug,
  Table2,
} from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "예제",
};

const examples = [
  { href: "/examples/showcase", icon: Blocks, title: "컴포넌트 쇼케이스", description: "shadcn/ui 주요 컴포넌트 모음" },
  { href: "/examples/form", icon: FormInput, title: "폼 검증", description: "React Hook Form + Zod 문의 폼과 설정 폼" },
  { href: "/examples/table", icon: Table2, title: "테이블", description: "검색, 정렬, 페이지네이션이 있는 사용자 표" },
  { href: "/examples/list", icon: List, title: "리스트", description: "상태 탭으로 거르는 사용자 카드 목록" },
  { href: "/examples/store", icon: Layers, title: "전역 상태", description: "Zustand 카운터 스토어" },
  { href: "/examples/api", icon: Plug, title: "API 연동", description: "백엔드 헬스체크 호출과 재시도" },
];

export default function ExamplesPage() {
  return (
    <PageContainer size="lg">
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
    </PageContainer>
  );
}
