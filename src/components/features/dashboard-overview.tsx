"use client";

import { FallbackNotice } from "@/components/common/fallback-notice";
import { StatCard } from "@/components/common/stat-card";
import { WeeklyVisitsChart } from "@/components/features/weekly-visits-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardSummary } from "@/hooks/use-dashboard-summary";

// 대시보드 본문. 데이터는 훅이 가져오며, 백엔드가 없으면 샘플 데이터가 표시된다.
export function DashboardOverview() {
  const { data, isLoading, isFallback, error, refetch } = useDashboardSummary();

  if (isLoading || data === null) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-6">
      <FallbackNotice isFallback={isFallback} error={error} onRetry={refetch} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {data.stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} changeRate={stat.changeRate} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>주간 방문자</CardTitle>
          </CardHeader>
          <CardContent>
            <WeeklyVisitsChart data={data.weeklyVisits} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {data.recentActivities.map((activity) => (
                <li key={activity.id} className="flex flex-col gap-1 border-b pb-3 last:border-b-0 last:pb-0">
                  <span className="text-sm break-keep">{activity.message}</span>
                  <span className="text-xs text-muted-foreground">{activity.occurredAt}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
