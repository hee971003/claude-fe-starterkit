import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/layout/page-container";
import { PublicShell } from "@/components/layout/public-shell";
import { siteConfig } from "@/config/site";

const quickStartSteps = [
  "src/config/site.ts에서 사이트 이름과 메뉴를 수정합니다.",
  "src/app/<경로>/ 아래에 페이지와 layout.tsx(앱 셸)를 추가하고 sidebarGroups에 메뉴를 등록합니다.",
  "API가 필요하면 lib/api에 서비스 함수를, hooks에 useQuery 기반 훅을 만듭니다.",
];

// 공개 홈. 사이드바 없이 헤더와 푸터를 PublicShell로 감싼다.
export default function HomePage() {
  return (
    <PublicShell>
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
            <Button asChild size="lg" variant="outline">
              <Link href="/login">로그인</Link>
            </Button>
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
    </PublicShell>
  );
}
