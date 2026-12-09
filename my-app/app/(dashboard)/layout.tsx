import { AppSidebar } from "@/components/layout/app-sidebar"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

/**
 * 대시보드 레이아웃: 왼쪽 사이드바 + 오른쪽(상단바 + 본문).
 *
 * - SidebarProvider: 사이드바의 열림/닫힘 상태를 하위 부품들에게 나눠주는 "방송국" 역할.
 * - SidebarInset: 사이드바 옆 본문 영역. 이 부품이 <main> 태그를 이미 만들어 주므로
 *   페이지 안에서 <main>을 또 쓰지 않습니다.
 * - 처음에는 사이드바가 열린 상태(기본값)로 시작합니다.
 *   (이전 상태를 쿠키로 읽어오는 방식은 이 프로젝트의 cacheComponents 설정과 충돌할 수 있어 쓰지 않습니다)
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardHeader />
        <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
