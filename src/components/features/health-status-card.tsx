"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHealthCheck } from "@/hooks/use-health-check";

// 백엔드 연결 상태를 보여주는 예시. API 호출은 훅과 API 계층에서만 수행한다.
export function HealthStatusCard() {
  const state = useHealthCheck();

  return (
    <Card>
      <CardHeader>
        <CardTitle>백엔드 헬스체크</CardTitle>
        <CardDescription>GET /api/health 응답을 확인합니다.</CardDescription>
      </CardHeader>
      <CardContent>
        {state.status === "loading" && <Skeleton className="h-6 w-40" />}
        {state.status === "success" && (
          <p className="font-medium text-green-600 dark:text-green-400">
            상태: {state.data.status}
          </p>
        )}
        {state.status === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {state.message}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
