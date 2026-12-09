import { Logo } from "@/components/shared/logo"
import { ThemeToggle } from "@/components/shared/theme-toggle"

/**
 * 인증 레이아웃: 로그인·회원가입처럼 "화면 가운데에 카드 하나"만 필요한 페이지용 틀.
 * 헤더/푸터 없이 로고와 카드만 가운데에 놓고, 오른쪽 위에 테마 버튼만 둡니다.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Logo className="text-lg" />
      <div className="w-full max-w-sm">{children}</div>
    </main>
  )
}
