import { connection } from "next/server"
import { ExternalLink, TriangleAlert } from "lucide-react"

import { EmptyState } from "@/components/shared/empty-state"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getNotionItems, type NotionItem } from "@/lib/notion/queries"

/**
 * Notion 데이터 소스의 항목을 목록으로 보여주는 서버 컴포넌트.
 *
 * 서버에서 Notion을 불러 결과를 HTML로 만들어 보내므로, 토큰은 브라우저에 가지 않습니다.
 * 불러오기에 실패하면 (예: 통합을 DB에 연결하지 않음) 화면이 깨지지 않고 안내 카드를 보여줍니다.
 */
export async function NotionItemList() {
  // 빌드 때 미리 그리지 말고, 실제 방문(요청)이 왔을 때 그리라는 표시입니다.
  // 덕분에 빌드가 Notion 상태(토큰 오류, 인터넷 끊김)에 영향을 받지 않습니다.
  // 결과는 getNotionItems의 캐시 덕분에 매번 Notion을 부르지는 않습니다.
  await connection()

  let items: NotionItem[]
  try {
    items = await getNotionItems()
  } catch (error) {
    // 실패 원인을 서버 로그(터미널)에 남기고, 화면에는 쉬운 안내만 보여줍니다.
    console.error("[Notion] 목록을 불러오지 못했어요:", error)
    return (
      <EmptyState
        icon={TriangleAlert}
        title="Notion에서 목록을 불러오지 못했어요"
        description="토큰과 데이터 소스 ID가 맞는지, 그 데이터베이스의 '연결(Connections)'에 통합을 추가했는지 확인해 주세요. 자세한 원인은 터미널 로그에 있어요."
      />
    )
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="아직 항목이 없어요"
        description="Notion 데이터베이스에 첫 줄을 추가하면 여기에 보여요."
      />
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notion 항목</CardTitle>
        <CardDescription>
          최근 수정 순으로 최대 20개를 보여줘요.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* divide-y: 줄 사이에 얇은 구분선 */}
        <ul className="divide-y">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <div className="flex min-w-0 flex-col gap-1">
                {/* truncate: 제목이 너무 길면 … 으로 줄임 */}
                <span className="truncate font-medium">{item.title}</span>
                {item.date && (
                  <span className="text-xs text-muted-foreground">
                    {item.date}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {item.status && (
                  <Badge variant="secondary">{item.status}</Badge>
                )}
                {/* Notion에서 원본 페이지를 새 탭으로 열기 */}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={`${item.title} Notion에서 열기`}
                >
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
