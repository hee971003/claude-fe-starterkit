import { z } from "zod";

// 문의 폼 검증 규칙. 폼(React Hook Form)과 서버 DTO 검증 기준을 맞출 때 이 스키마를 재사용한다.
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "이름은 2자 이상 입력해 주세요.")
    .max(20, "이름은 20자 이하로 입력해 주세요."),
  email: z.email("올바른 이메일 형식이 아닙니다."),
  message: z
    .string()
    .trim()
    .min(10, "메시지는 10자 이상 입력해 주세요.")
    .max(500, "메시지는 500자 이하로 입력해 주세요."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
