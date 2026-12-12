"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * 테마(밝게 / 어둡게 / 시스템 설정 따르기)를 바꾸는 버튼.
 *
 * - 테마 저장·적용은 `next-themes`의 `useTheme`이 모두 처리합니다.
 * - 해/달 아이콘의 전환은 CSS(`dark:` 클래스)로만 처리해서,
 *   자바스크립트 상태가 필요 없고 화면이 깜빡이지 않습니다.
 * - 이 프로젝트의 shadcn은 Base UI 방식이라 Radix의 `asChild` 대신
 *   `render={<Button />}` 형태로 "트리거를 어떤 모양으로 그릴지" 지정합니다.
 */
export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" size="icon" aria-label="테마 변경" />}
      >
        {/* 밝은 테마: 해가 보임 / 어두운 테마: 해가 작아지며 사라짐 */}
        <Sun className="scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        {/* 밝은 테마: 달이 숨음 / 어두운 테마: 달이 나타남 */}
        <Moon className="absolute scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      </DropdownMenuTrigger>
      {/* w-36: 기본값(트리거 너비)이 아이콘 버튼이라 너무 좁아서 직접 지정 */}
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          밝게
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          어둡게
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          시스템 설정
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
