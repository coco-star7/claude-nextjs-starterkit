import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

/**
 * Hero 섹션: 사이트에 들어오면 가장 먼저 보이는 큰 소개 영역.
 * (제목 + 한 줄 설명 + 행동 버튼)
 */
export function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Badge variant="secondary">개인 포트폴리오</Badge>
        {/* 큰 제목: 사이트 이름은 site-config.ts에서 가져옵니다. (이름을 바꾸면 여기도 같이 바뀜) */}
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          {siteConfig.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* size="lg": 큰 버튼. 링크(<a>)로 그리기 위해 render + nativeButton={false} 사용 */}
          {/* href="#ai": 같은 페이지 안의 AI 섹션으로 스크롤 이동합니다. */}
          <Button size="lg" render={<Link href="#ai" />} nativeButton={false}>
            프로젝트 보기
            <ArrowRight data-icon="inline-end" />
          </Button>
          {/* GitHub은 다른 사이트이므로 일반 링크(<a>)로 새 탭에서 엽니다. */}
          <Button
            size="lg"
            variant="outline"
            render={
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
          >
            GitHub
          </Button>
        </div>
      </Container>
    </section>
  )
}
