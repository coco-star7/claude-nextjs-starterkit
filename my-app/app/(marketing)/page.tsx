import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

/**
 * 홈 페이지("/") = 간단한 시작 화면.
 * 앱 이름, 한 줄 설명, 대시보드로 가는 버튼만 있습니다.
 * 어떤 프로그램을 만들든 그대로 쓸 수 있도록 내용을 최소로 두었습니다.
 * (비유: 건물 1층 로비. 안내 문구와 엘리베이터 버튼만 있으면 충분)
 */
export default function HomePage() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        {/* 이름과 설명은 site-config.ts에서 가져옵니다. (거기만 고치면 여기도 바뀜) */}
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          {siteConfig.description}
        </p>
        {/* 링크를 버튼 모양으로 그리기 위해 render + nativeButton={false} 사용 */}
        <Button
          size="lg"
          render={<Link href="/dashboard" />}
          nativeButton={false}
        >
          대시보드로 가기
          <ArrowRight data-icon="inline-end" />
        </Button>
      </Container>
    </section>
  )
}
