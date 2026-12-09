import Link from "next/link"

import { Container } from "@/components/layout/container"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Logo } from "@/components/shared/logo"
import { NavLink } from "@/components/shared/nav-link"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

/**
 * 사이트 맨 위의 헤더(로고 · 메뉴 · 테마 버튼 · 로그인).
 *
 * - `sticky top-0`: 스크롤을 내려도 헤더가 화면 위에 붙어 있습니다.
 * - `hidden md:flex`: 좁은 화면에서는 가로 메뉴를 숨기고, 대신 MobileNav(햄버거)를 보여줍니다.
 * - 이 컴포넌트 자체는 서버 컴포넌트이고, 상호작용이 필요한 조각(MobileNav, ThemeToggle, NavLink)만
 *   각자 "use client"를 가지고 있습니다.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <Container className="flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <MobileNav />
          <Logo />
          {/* 넓은 화면용 가로 메뉴 */}
          <nav className="hidden items-center gap-6 md:flex">
            {siteConfig.mainNav.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.title}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* 링크이면서 버튼 모양: Button에 Link를 "그릴 모양"으로 넘깁니다.
              버튼이 아닌 태그(<a>)로 그리기 때문에 nativeButton={false}를 함께 지정합니다. */}
          <Button render={<Link href="/login" />} nativeButton={false}>
            로그인
          </Button>
        </div>
      </Container>
    </header>
  )
}
