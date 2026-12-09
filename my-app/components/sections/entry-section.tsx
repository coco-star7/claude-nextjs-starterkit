import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { SectionItem } from "@/lib/site-config"

// 카드 한 장(항목)의 모양(타입)입니다.
// 나중에 DB(entries 테이블)에서 가져오는 데이터도 이 모양과 똑같이 맞출 예정입니다.
export type Entry = {
  id: string // 항목을 구분하는 고유 값
  title: string // 카드 제목
  description: string // 카드 설명
  link?: string // 관련 링크 (없어도 됨. "?"는 "선택 사항"이라는 뜻)
  tags?: string[] // 태그 목록 (없어도 됨)
}

type EntrySectionProps = {
  section: SectionItem // 이 섹션의 id · 제목 · 설명
  entries: Entry[] // 이 섹션에 보여줄 카드 항목들
}

/**
 * EntrySection: 섹션 제목 + 설명 + 카드 격자를 그려 주는 재사용 부품.
 * (비유: "게시판 틀" 하나. 틀은 같고, 안에 붙이는 카드(글)만 섹션마다 달라집니다)
 * 화면 크기별 칸 수: 모바일 1칸 → 태블릿 2칸 → 데스크톱 3칸
 */
export function EntrySection({ section, entries }: EntrySectionProps) {
  return (
    // id={section.id}: 메뉴에서 "#ai" 같은 주소로 이동하면 이 섹션으로 스크롤됩니다.
    // scroll-mt-16: 위에 고정된 헤더에 제목이 가려지지 않도록 여유를 둡니다.
    <section id={section.id} className="scroll-mt-16 border-t py-16 sm:py-20">
      <Container>
        <div className="mb-10 space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{section.title}</h2>
          <p className="text-muted-foreground">{section.description}</p>
        </div>

        {/* 항목이 하나도 없을 때는 안내 문구를 보여줍니다. */}
        {entries.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">
            아직 등록된 항목이 없습니다.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <Card key={entry.id}>
                <CardHeader>
                  <CardTitle>{entry.title}</CardTitle>
                  <CardDescription>{entry.description}</CardDescription>

                  {/* 태그가 있을 때만 작은 배지로 보여줍니다. */}
                  {entry.tags && entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {entry.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* 링크가 있을 때만 "자세히 보기"를 보여줍니다. 새 탭에서 열립니다. */}
                  {entry.link && (
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pt-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      자세히 보기
                    </a>
                  )}
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
