"use client";

import { Button } from "@/components/ui/button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

// 세그먼트 렌더링 중 발생한 에러를 잡아 다시 시도할 수 있게 한다.
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">문제가 발생했습니다</h1>
      <p className="text-muted-foreground">
        {error.message || "잠시 후 다시 시도해 주세요."}
      </p>
      <Button onClick={reset} className="mt-2">
        다시 시도
      </Button>
    </main>
  );
}
