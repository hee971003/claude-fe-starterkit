// 백엔드(Spring Boot) 공통 응답 형식과 동일하게 유지한다.
export type ApiErrorBody = {
  code: string;
  message: string;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T | null;
  error: ApiErrorBody | null;
};
