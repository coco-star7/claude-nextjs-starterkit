import type { Metadata } from "next"
import { Suspense } from "react"
import { Settings } from "lucide-react"

import { CreateItemForm } from "@/components/notion/create-item-form"
import { NotionItemList } from "@/components/notion/notion-item-list"
import { EmptyState } from "@/components/shared/empty-state"
import { PageHeader } from "@/components/shared/page-header"
import { Skeleton } from "@/components/ui/skeleton"
import { isNotionConfigured } from "@/lib/notion/client"

// 이 페이지의 브라우저 탭 제목
export const metadata: Metadata = { title: "대시보드" }

/**
 * 대시보드 페이지: 연결한 Notion 데이터베이스의 항목을 보여줍니다.
 *
 * - 환경변수(.env.local)가 없으면 → 설정 방법 안내
 * - 있으면 → 새 항목 추가 폼 + Notion 목록 (불러오는 동안은 회색 뼈대 화면)
 */
export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="대시보드"
        description="연결한 Notion 데이터베이스의 내용을 확인하세요."
      />

      {isNotionConfigured() ? (
        <div className="flex flex-col gap-4">
          {/* 새 항목 추가 폼 (Notion에 바로 저장) */}
          <CreateItemForm />
          {/* Suspense: 목록을 기다리는 동안 fallback(뼈대 화면)을 먼저 보여줍니다.
              (비유: 음식이 나오기 전에 빈 접시부터 깔아 두기) */}
          <Suspense fallback={<ListSkeleton />}>
            <NotionItemList />
          </Suspense>
        </div>
      ) : (
        <EmptyState
          icon={Settings}
          title="Notion 설정이 필요해요"
          description="my-app/.env.example 을 복사해 .env.local 을 만들고 NOTION_TOKEN, NOTION_DATA_SOURCE_ID 를 채운 뒤 개발 서버를 다시 켜 주세요."
        />
      )}
    </>
  )
}

/** 목록을 불러오는 동안 보여줄 회색 뼈대 화면 */
function ListSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 5 }).map((_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  )
}
