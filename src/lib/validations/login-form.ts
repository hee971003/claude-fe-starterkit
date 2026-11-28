import { z } from "zod";

// 로그인 폼 검증 규칙. 비밀번호는 공백도 유효한 문자이므로 trim하지 않는다.
export const loginFormSchema = z.object({
  email: z.email("올바른 이메일 형식이 아닙니다."),
  password: z.string().min(8, "비밀번호는 8자 이상 입력해 주세요."),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;
