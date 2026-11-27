// API 호출 실패를 나타내는 커스텀 에러. 서버의 error.code / error.message를 담는다.
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}
