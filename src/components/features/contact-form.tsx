"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact-form";

const EMPTY_VALUES: ContactFormValues = { name: "", email: "", message: "" };

// React Hook Form + Zod 검증 예시. 실제 제출은 API 클라이언트 계층으로 분리해 연결한다.
export function ContactForm() {
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  const onSubmit = form.handleSubmit((values) => {
    // 데모용으로 화면에만 결과를 보여준다.
    setSubmitted(values);
    form.reset(EMPTY_VALUES);
  });

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-name">이름</FieldLabel>
              <Input
                {...field}
                id="contact-name"
                placeholder="홍길동"
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={fieldState.error ? [fieldState.error] : []} />
            </Field>
          )}
        />

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-email">이메일</FieldLabel>
              <Input
                {...field}
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={fieldState.error ? [fieldState.error] : []} />
            </Field>
          )}
        />

        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-message">메시지</FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                rows={4}
                placeholder="문의 내용을 입력해 주세요."
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={fieldState.error ? [fieldState.error] : []} />
            </Field>
          )}
        />

        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={form.formState.isSubmitting}
        >
          제출하기
        </Button>
      </form>

      {submitted && (
        <div
          role="status"
          className="rounded-lg border bg-muted/50 p-4 text-sm"
        >
          <p className="mb-2 font-medium">제출된 값</p>
          <pre className="overflow-x-auto whitespace-pre-wrap break-all text-muted-foreground">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
