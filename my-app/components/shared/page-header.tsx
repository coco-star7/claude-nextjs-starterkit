import { cn } from "@/lib/utils"

/**
 * 페이지 맨 위의 제목 영역(제목 + 설명 + 오른쪽 버튼).
 * 거의 모든 페이지가 같은 모양의 제목을 쓰기 때문에 한 번만 만들어 재사용합니다.
 *
 * 사용 예:
 *   <PageHeader title="대시보드" description="한눈에 보는 현황">
 *     <Button>새로 만들기</Button>
 *   </PageHeader>
 */
export function PageHeader({
  title,
  description,
  children,
  className,
}: {
  title: string
  description?: string
  // 제목 오른쪽에 놓을 버튼 등(선택)
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}
