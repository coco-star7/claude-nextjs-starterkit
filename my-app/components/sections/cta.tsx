import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

/**
 * CTA 섹션 (Call To Action, "행동을 유도하는 영역").
 * 포트폴리오에서는 맨 아래 "연락" 영역으로 사용합니다.
 * id="contact": 메뉴에서 "#contact" 주소로 이동하면 이 섹션으로 스크롤됩니다.
 */
export function Cta() {
  return (
    <section id="contact" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold tracking-tight">연락하기</h2>
          <p className="max-w-lg text-primary-foreground/80">
            프로젝트나 협업에 대해 궁금한 점이 있다면 편하게 연락 주세요.
          </p>
          <Button
            size="lg"
            variant="secondary"
            render={
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            nativeButton={false}
          >
            GitHub 방문하기
          </Button>
        </div>
      </Container>
    </section>
  )
}
