"use client"

import { TriangleAlert } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"

/**
 * 오류 페이지: 화면을 그리다 예상치 못한 오류가 나면 앱이 하얗게 멈추는 대신 이 화면을 보여줍니다.
 * (Next.js 규칙: error.tsx는 반드시 "use client"여야 합니다)
 * `reset`을 부르면 같은 화면을 다시 시도합니다.
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <EmptyState
        icon={TriangleAlert}
        title="문제가 생겼어요"
        description="잠시 후 다시 시도해 주세요."
      >
        <Button onClick={() => reset()}>다시 시도</Button>
      </EmptyState>
    </main>
  )
}
