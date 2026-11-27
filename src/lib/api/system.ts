import { apiRequest } from "@/lib/api/client";

export type HealthStatus = {
  status: string;
};

// 백엔드 헬스체크 예시. 실제 엔드포인트에 맞춰 경로를 수정하세요.
export function getHealthStatus(): Promise<HealthStatus> {
  return apiRequest<HealthStatus>("/api/health", { method: "GET" });
}
