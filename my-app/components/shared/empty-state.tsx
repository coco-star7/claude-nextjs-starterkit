import type { LucideIcon } from "lucide-react"
import { Inbox } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * "보여줄 내용이 없어요" 안내 화면.
 * 목록이 비었을 때, 검색 결과가 없을 때, 404 페이지 등에서 공통으로 씁니다.
 *
 * 사용 예:
 *   <EmptyState title="아직 글이 없어요" description="첫 글을 써보세요.">
 *     <Button>글 쓰기</Button>
 *   </EmptyState>
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  children,
  className,
}: {
  icon?: LucideIcon
  title: string
  description?: string
  // 아래에 놓을 버튼 등(선택)
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-10 text-center",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <Icon className="size-6 text-muted-foreground" />
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && (
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {children && <div className="mt-2 flex gap-2">{children}</div>}
    </div>
  )
}
