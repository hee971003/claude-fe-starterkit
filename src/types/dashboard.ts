// 백엔드 대시보드 응답 형식(GET /api/v1/dashboard/summary). 실서버에 아직 없으므로 백엔드 스펙에 맞춰 수정하세요.
export type DashboardStat = {
  label: string;
  value: number;
  changeRate: number;
};

export type DailyVisit = {
  day: string;
  count: number;
};

export type DashboardActivity = {
  id: number;
  message: string;
  occurredAt: string;
};

export type DashboardSummary = {
  stats: DashboardStat[];
  weeklyVisits: DailyVisit[];
  recentActivities: DashboardActivity[];
};
