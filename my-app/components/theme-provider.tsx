"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * 다크모드(어두운 화면) 기능을 앱 전체에 제공하는 컴포넌트.
 *
 * 검증된 라이브러리 `next-themes`를 그대로 감쌌습니다. (shadcn 공식 문서 방식)
 * - 선택한 테마를 브라우저에 저장해서 새로고침해도 유지합니다.
 * - 화면이 처음 뜰 때 밝은 화면이 번쩍이는 "깜빡임"을 막아줍니다.
 *
 * "use client": 브라우저에서 동작하는 컴포넌트라는 표시입니다.
 * (테마는 사용자의 브라우저 설정과 저장소를 읽어야 하기 때문)
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
