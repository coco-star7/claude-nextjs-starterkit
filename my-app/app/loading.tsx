import { Container } from "@/components/layout/container"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * 로딩 화면: 페이지 내용을 불러오는 동안 자동으로 보여지는 회색 자리표시(스켈레톤)입니다.
 * 빈 화면 대신 "곧 내용이 나옵니다"를 알려 줘서 기다림이 덜 답답합니다.
 */
export default function Loading() {
  return (
    <Container className="space-y-4 py-10">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-40 w-full" />
    </Container>
  )
}
