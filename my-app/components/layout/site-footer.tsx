import { Container } from "@/components/layout/container"
import { NavLink } from "@/components/shared/nav-link"
import { siteConfig } from "@/lib/site-config"

/**
 * 사이트 맨 아래 푸터(저작권 문구 + 링크).
 * 링크 목록은 `lib/site-config.ts`의 footerNav에서 가져옵니다.
 */
export function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © {siteConfig.name}. All rights reserved.
        </p>
        <nav className="flex items-center gap-4">
          {siteConfig.footerNav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.title}
            </NavLink>
          ))}
        </nav>
      </Container>
    </footer>
  )
}
