// 백엔드 사용자 응답 형식(GET /api/v1/users). 실서버는 id, email, name, createdAt만 준다.
// role, status는 백엔드가 추가하기 전까지 없을 수 있으므로 선택 필드로 둔다.
export type UserStatus = "ACTIVE" | "PENDING" | "INACTIVE";

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  role?: string | null;
  status?: UserStatus | null;
};
