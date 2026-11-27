"use client";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCounterStore } from "@/store/counter-store";

// Zustand 스토어를 구독하는 예시 컴포넌트. 필요한 값만 선택(selector)해 불필요한 리렌더링을 줄인다.
export function Counter() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-5xl font-bold tabular-nums" aria-live="polite">
        {count}
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={decrement} aria-label="감소">
          <Minus />
        </Button>
        <Button variant="outline" size="icon" onClick={reset} aria-label="초기화">
          <RotateCcw />
        </Button>
        <Button size="icon" onClick={increment} aria-label="증가">
          <Plus />
        </Button>
      </div>
    </div>
  );
}
