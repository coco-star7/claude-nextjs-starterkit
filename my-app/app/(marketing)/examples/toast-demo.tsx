"use client"

import { toast } from "sonner"

import { Button } from "@/components/ui/button"

/**
 * 토스트(화면 구석에 잠깐 떴다 사라지는 알림) 띄우기 예시 버튼.
 * 클릭 이벤트가 필요해서 이 부분만 "use client"로 분리했습니다.
 * (예제 페이지 전체를 클라이언트 컴포넌트로 만들지 않기 위한 방법)
 */
export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => toast("기본 알림이에요.")}>기본</Button>
      <Button variant="outline" onClick={() => toast.success("저장되었어요!")}>
        성공
      </Button>
      <Button
        variant="destructive"
        onClick={() => toast.error("문제가 생겼어요.")}
      >
        오류
      </Button>
    </div>
  )
}
