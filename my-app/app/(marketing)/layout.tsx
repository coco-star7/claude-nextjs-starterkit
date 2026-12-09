import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"

/**
 * 마케팅 레이아웃: 위에 헤더, 아래에 푸터가 붙는 기본 웹사이트 틀.
 *
 * 폴더 이름 `(marketing)`처럼 괄호가 있으면 "그룹 이름표"일 뿐 주소에는 나타나지 않습니다.
 * 즉 이 폴더 안의 `page.tsx`는 "/" 주소가 됩니다.
 * `flex-1`: 내용이 짧아도 푸터가 화면 맨 아래에 붙도록 본문이 남은 공간을 채웁니다.
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  )
}
