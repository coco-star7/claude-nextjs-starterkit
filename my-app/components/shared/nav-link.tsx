"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

/**
 * 메뉴 링크 한 칸. 지금 보고 있는 페이지면 글자를 진하게 강조합니다.
 *
 * `usePathname`은 Next.js에 내장된 기능으로, 현재 주소(예: "/dashboard")를 알려줍니다.
 * 별도 라이브러리가 필요 없습니다.
 */
export function NavLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string
  children: React.ReactNode
  className?: string
  // 모바일 메뉴에서 링크를 누르면 메뉴를 닫기 위해 쓰는 선택 항목
  onClick?: () => void
}) {
  const pathname = usePathname()

  // 홈("/")은 정확히 같을 때만, 나머지는 하위 주소(/dashboard/abc)도 "현재 페이지"로 봅니다.
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      onClick={onClick}
      // 스크린리더(화면 읽어주는 도구)에게 "현재 페이지"임을 알려줍니다.
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-sm transition-colors hover:text-foreground",
        isActive ? "font-medium text-foreground" : "text-muted-foreground",
        className
      )}
    >
      {children}
    </Link>
  )
}
