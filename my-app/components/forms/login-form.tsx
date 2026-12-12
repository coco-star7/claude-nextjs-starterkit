"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

// 입력값이 지켜야 할 규칙을 zod(검증 라이브러리)로 선언합니다.
// 규칙을 한 곳에 적어 두면 화면의 에러 문구와 타입(TypeScript)이 함께 만들어집니다.
const formSchema = z.object({
  email: z.email("올바른 이메일 형식이 아니에요."),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 해요."),
})

// 위 규칙에서 자동으로 만들어지는 타입(입력값의 모양)
type LoginValues = z.infer<typeof formSchema>

/**
 * 로그인 폼 예시. 폼 구성은 shadcn 공식 가이드 방식입니다.
 *  - react-hook-form: 입력값 상태와 제출을 관리 (입력할 때마다 화면이 다시 그려지는 낭비를 줄여줌)
 *  - zod + zodResolver: 위에서 적은 규칙으로 입력값을 검사
 *  - Field 부품: 라벨 / 입력창 / 에러 문구를 한 묶음으로 배치
 *
 * 실제 로그인 처리는 들어 있지 않고, 제출하면 토스트(알림)만 띄웁니다.
 */
export function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  })

  // 검사를 통과했을 때만 실행됩니다. 여기에 서버 요청(API 호출)을 넣으면 됩니다.
  function onSubmit(values: LoginValues) {
    toast.success(
      "검사를 통과했어요! (예시: 실제 로그인은 연결되어 있지 않아요)",
      {
        description: values.email,
      }
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>로그인</CardTitle>
        <CardDescription>이메일과 비밀번호를 입력하세요.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-email">이메일</FieldLabel>
                  <Input
                    {...field}
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="login-password">비밀번호</FieldLabel>
                  <Input
                    {...field}
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Button type="submit" form="login-form" className="w-full">
              로그인
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
