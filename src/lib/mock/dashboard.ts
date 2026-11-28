import type { DashboardSummary } from "@/types/dashboard";

// 백엔드 미연결 시 보여 주는 샘플 대시보드 데이터.
export const SAMPLE_DASHBOARD: DashboardSummary = {
  stats: [
    { label: "총 사용자", value: 1280, changeRate: 4.2 },
    { label: "오늘 방문", value: 342, changeRate: -1.8 },
    { label: "전환율", value: 3.6, changeRate: 0.4 },
    { label: "문의", value: 27, changeRate: 12.5 },
  ],
  weeklyVisits: [
    { day: "월", count: 210 },
    { day: "화", count: 260 },
    { day: "수", count: 240 },
    { day: "목", count: 310 },
    { day: "금", count: 290 },
    { day: "토", count: 180 },
    { day: "일", count: 150 },
  ],
  recentActivities: [
    { id: 1, message: "새 사용자가 가입했습니다.", occurredAt: "5분 전" },
    { id: 2, message: "문의 3건이 접수되었습니다.", occurredAt: "1시간 전" },
    { id: 3, message: "설정이 변경되었습니다.", occurredAt: "3시간 전" },
    { id: 4, message: "백업이 완료되었습니다.", occurredAt: "어제" },
  ],
};
