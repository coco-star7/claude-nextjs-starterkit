"use client"

import { useState } from "react"
import { Menu } from "lucide-react"

import { NavLink } from "@/components/shared/nav-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { siteConfig } from "@/lib/site-config"

/**
 * 모바일(좁은 화면)용 메뉴. 햄버거 버튼(≡)을 누르면 옆에서 메뉴가 밀려 나옵니다.
 *
 * - `md:hidden`: 화면이 넓어지면(768px 이상) 이 버튼은 숨겨지고, 헤더의 가로 메뉴가 보입니다.
 * - `open` 상태를 직접 관리하는 이유: 메뉴 링크를 눌렀을 때 시트를 자동으로 닫기 위해서입니다.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-4 px-4">
          {siteConfig.mainNav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-base"
              onClick={() => setOpen(false)}
            >
              {item.title}
            </NavLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
