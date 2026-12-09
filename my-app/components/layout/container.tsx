import { cn } from "@/lib/utils"

/**
 * 내용의 좌우 폭과 여백을 맞춰주는 상자.
 * 헤더, 본문, 푸터가 모두 같은 폭으로 정렬되도록 같은 상자를 씁니다.
 * (비유: 모든 방의 벽 위치를 똑같이 맞추는 기준선)
 */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}
      {...props}
    />
  )
}
