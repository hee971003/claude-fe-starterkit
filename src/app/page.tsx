import { ArrowRight, Database, FormInput, Layers, Plug, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageContainer } from "@/components/layout/page-container";
import { siteConfig } from "@/config/site";

const features = [
  { icon: Layers, title: "App Router", description: "Next.js 16 App Router 구조와 route group 레이아웃." },
  { icon: FormInput, title: "폼 & 검증", description: "React Hook Form과 Zod로 타입 안전한 폼 구현." },
  { icon: Database, title: "데이터 화면", description: "대시보드, 테이블, 리스트를 샘플 데이터로 바로 확인." },
  { icon: Plug, title: "API 계층 분리", description: "fetch 래퍼와 ApiResponse 타입, 백엔드 미연결 대응." },
  { icon: Sparkles, title: "shadcn/ui", description: "Radix 기반 컴포넌트를 복사해 바로 커스터마이즈." },
];

const quickStartSteps = [
  "src/config/site.ts에서 사이트 이름과 메뉴를 수정합니다.",
  "src/app/(app)/ 아래에 페이지를 추가하고 sidebarGroups에 메뉴를 등록합니다.",
  "API가 필요하면 lib/api에 서비스 함수를, hooks에 useQuery 기반 훅을 만듭니다.",
];

export default function HomePage() {
  return (
    <PageContainer className="space-y-12 py-12 sm:py-20">
      <section className="flex flex-col items-start gap-6">
        <p className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Next.js 16 · Tailwind CSS v4 · shadcn/ui
        </p>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight break-keep sm:text-5xl">
          {siteConfig.name}으로 웹 서비스를 빠르게 시작하세요
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link href="/dashboard">
              대시보드 보기
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/examples">예제 둘러보기</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="features-title" className="space-y-6">
        <h2 id="features-title" className="text-xl font-semibold">
          포함된 기능
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <CardHeader>
                  <Icon className="mb-2 size-5 text-muted-foreground" aria-hidden="true" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="quick-start-title" className="space-y-6">
        <h2 id="quick-start-title" className="text-xl font-semibold">
          빠른 시작
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-muted-foreground">
          {quickStartSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </PageContainer>
  );
}
