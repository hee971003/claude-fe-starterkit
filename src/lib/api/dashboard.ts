import { apiRequest } from "@/lib/api/client";
import type { DashboardSummary } from "@/types/dashboard";

// 대시보드 요약 조회: GET /api/v1/dashboard/summary.
// 현재 실서버에는 이 경로가 없어(404) 샘플 데이터로 대체된다. 백엔드가 추가되면 그대로 동작한다.
export function getDashboardSummary(signal?: AbortSignal): Promise<DashboardSummary> {
  return apiRequest<DashboardSummary>("/api/v1/dashboard/summary", { method: "GET", signal });
}
