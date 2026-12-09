import type { Metadata } from "next"

import { LoginForm } from "@/components/forms/login-form"

export const metadata: Metadata = { title: "로그인" }

/** 로그인 페이지("/login"). 가운데 정렬 틀은 (auth)/layout.tsx가 만들어 줍니다. */
export default function LoginPage() {
  return <LoginForm />
}
