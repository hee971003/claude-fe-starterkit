import { ArrowRight, Database, FormInput, Layers, Plug, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const features = [
  { icon: Layers, title: "App Router", description: "Next.js 16 App Router 구조와 레이아웃 공유." },
  { icon: FormInput, title: "폼 & 검증", description: "React Hook Form과 Zod로 타입 안전한 폼 구현." },
  { icon: Database, title: "상태 관리", description: "Zustand 스토어를 컴포넌트에서 간단히 사용." },
  { icon: Plug, title: "API 계층 분리", description: "fetch 래퍼와 ApiResponse 타입으로 백엔드 연동." },
  { icon: Sparkles, title: "shadcn/ui", description: "Radix 기반 컴포넌트를 복사해 바로 커스터마이즈." },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-4 py-12 sm:px-6 sm:py-20">
      <section className="flex flex-col items-start gap-6">
        <p className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Next.js 16 · Tailwind CSS v4 · shadcn/ui
        </p>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          {siteConfig.name}으로 웹 서비스를 빠르게 시작하세요
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link href="/examples">
              예제 둘러보기
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/examples/api">백엔드 연동 확인</Link>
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
    </main>
  );
}
