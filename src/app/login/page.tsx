import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/features/login-form";
import { PublicShell } from "@/components/layout/public-shell";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "로그인",
};

export default function LoginPage() {
  return (
    <PublicShell>
      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <Card className="w-full max-w-sm [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">로그인</CardTitle>
            <CardDescription>이메일과 비밀번호를 입력해 계정에 로그인하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
          <CardFooter className="justify-center gap-1 text-sm text-muted-foreground">
            계정이 없으신가요?
            <Link href="/signup" className="font-medium text-foreground underline-offset-4 hover:underline">
              회원가입
            </Link>
          </CardFooter>
        </Card>
      </div>
    </PublicShell>
  );
}
