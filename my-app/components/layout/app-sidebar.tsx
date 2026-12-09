"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, LayoutDashboard, type LucideIcon } from "lucide-react"

import { Logo } from "@/components/shared/logo"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { siteConfig } from "@/lib/site-config"

// 메뉴 주소별로 어떤 아이콘을 쓸지 정해 둔 표입니다. 없는 주소는 아이콘 없이 글자만 보입니다.
const iconMap: Record<string, LucideIcon> = {
  "/dashboard": LayoutDashboard,
  "/": Home,
}

/**
 * 대시보드 왼쪽 사이드바.
 *
 * shadcn의 `sidebar` 부품을 조립만 했습니다. 아래 기능은 부품이 이미 제공합니다.
 * - 접기/펴기 (키보드 Ctrl+B)
 * - 모바일에서는 자동으로 옆에서 밀려 나오는 시트(Sheet)로 바뀜
 * 메뉴 목록은 `lib/site-config.ts`의 dashboardNav에서 가져옵니다.
 */
export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-3">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {siteConfig.dashboardNav.map((item) => {
                const Icon = iconMap[item.href]
                return (
                  <SidebarMenuItem key={item.href}>
                    {/* render={<Link />}: 버튼 대신 링크(<a>)로 그리라는 뜻 (Base UI 방식) */}
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      render={<Link href={item.href} />}
                    >
                      {Icon && <Icon />}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* 사이드바 가장자리의 얇은 막대: 마우스로 누르면 접고 펼 수 있습니다. */}
      <SidebarRail />
    </Sidebar>
  )
}
