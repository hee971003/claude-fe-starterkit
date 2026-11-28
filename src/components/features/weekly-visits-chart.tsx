"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import type { DailyVisit } from "@/types/dashboard";

// 차트 색과 라벨은 config에서 정한다. shadcn chart가 CSS 변수로 연결한다.
const chartConfig = {
  count: {
    label: "방문자",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

// 요일별 방문자 막대 차트(shadcn chart + recharts).
export function WeeklyVisitsChart({ data }: { data: DailyVisit[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="count" fill="var(--color-count)" radius={6} />
      </BarChart>
    </ChartContainer>
  );
}
