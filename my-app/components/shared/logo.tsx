import Link from "next/link"
import { Rocket } from "lucide-react"

import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/**
 * 사이트 로고(아이콘 + 사이트 이름).
 * 클릭하면 홈("/")으로 이동합니다. 사이트 이름은 `lib/site-config.ts`에서 가져옵니다.
 *
 * "use client"가 없는 서버 컴포넌트입니다.
 * (상호작용이 없는 단순 화면은 서버에서 그리는 편이 가볍습니다)
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-semibold", className)}
    >
      <Rocket className="size-5" />
      <span>{siteConfig.name}</span>
    </Link>
  )
}
