"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHealthCheck } from "@/hooks/use-health-check";

// 백엔드 연결 상태를 보여 주는 예시. 실패하면 메시지와 재시도 버튼을 보여 준다.
export function HealthStatusCard() {
  const { data, isLoading, isError, error, refetch } = useHealthCheck();

  return (
    <Card>
      <CardHeader>
        <CardTitle>백엔드 헬스체크</CardTitle>
        <CardDescription>GET /api/v1/health 응답을 확인합니다.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <Skeleton className="h-6 w-40" />}
        {!isLoading && isError && (
          <div className="space-y-3">
            <p role="alert" className="text-sm break-keep text-destructive">
              {error}
            </p>
            <p className="text-xs break-keep text-muted-foreground">
              백엔드가 꺼져 있어도 다른 페이지는 정상적으로 사용할 수 있습니다.
            </p>
            <Button variant="outline" size="sm" onClick={refetch}>
              <RefreshCw data-icon="inline-start" />
              다시 시도
            </Button>
          </div>
        )}
        {!isLoading && !isError && data !== null && (
          <p className="font-medium text-green-600 dark:text-green-400">상태: {data.status}</p>
        )}
      </CardContent>
    </Card>
  );
}
