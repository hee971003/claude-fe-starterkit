import { useFallbackQuery } from "@/hooks/use-fallback-query";
import { getDashboardSummary } from "@/lib/api/dashboard";
import { SAMPLE_DASHBOARD } from "@/lib/mock/dashboard";
import type { DashboardSummary } from "@/types/dashboard";

export const DASHBOARD_QUERY_KEY = ["dashboard", "summary"] as const;

// 백엔드 실패 시 샘플 대시보드 데이터로 대체한다(isFallback으로 구분).
export function useDashboardSummary() {
  return useFallbackQuery<DashboardSummary>({
    queryKey: DASHBOARD_QUERY_KEY,
    queryFn: getDashboardSummary,
    fallbackData: SAMPLE_DASHBOARD,
  });
}
