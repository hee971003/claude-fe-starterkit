import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api/errors";
import { getHealthStatus, type HealthStatus } from "@/lib/api/system";

export type HealthCheckState =
  | { status: "loading" }
  | { status: "success"; data: HealthStatus }
  | { status: "error"; message: string };

// 컴포넌트에서 API를 직접 호출하지 않도록 훅으로 감싼다.
export function useHealthCheck(): HealthCheckState {
  const [state, setState] = useState<HealthCheckState>({ status: "loading" });

  useEffect(() => {
    // 언마운트된 뒤 상태를 갱신하지 않도록 취소 플래그를 둔다.
    let isCancelled = false;

    getHealthStatus()
      .then((data) => {
        if (!isCancelled) setState({ status: "success", data });
      })
      .catch((error: unknown) => {
        if (isCancelled) return;
        const message =
          error instanceof ApiError
            ? error.message
            : "알 수 없는 오류가 발생했습니다.";
        setState({ status: "error", message });
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return state;
}
