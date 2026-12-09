import Link from "next/link"
import { FileQuestion } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"

/** 404 페이지: 존재하지 않는 주소로 들어왔을 때 자동으로 보여집니다. */
export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <EmptyState
        icon={FileQuestion}
        title="페이지를 찾을 수 없어요"
        description="주소가 잘못되었거나 페이지가 이동되었을 수 있어요."
      >
        <Button render={<Link href="/" />} nativeButton={false}>
          홈으로 돌아가기
        </Button>
      </EmptyState>
    </main>
  )
}
