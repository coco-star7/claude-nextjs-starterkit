import "server-only"

import { isFullDataSource, isFullPage } from "@notionhq/client"
import { cacheLife, cacheTag } from "next/cache"

import { getServerEnv } from "@/lib/env"
import { getNotionClient } from "@/lib/notion/client"
import {
  findFirstDate,
  findFirstSelect,
  getTitle,
} from "@/lib/notion/properties"

/**
 * Notion에서 데이터를 "읽어 오는" 함수 모음.
 *
 * 화면(페이지)은 Notion의 복잡한 모양을 몰라도 되도록,
 * 여기서 우리 앱에 맞는 깔끔한 모양(NotionItem)으로 바꿔서 넘겨줍니다.
 * (비유: 창고(Notion)에서 물건을 꺼내 진열대(화면)에 올리기 좋게 포장해 주는 곳)
 */

// 캐시 이름표. 나중에 "이 이름표가 붙은 캐시를 새로고침해!"라고 할 때 씁니다.
export const NOTION_ITEMS_TAG = "notion-items"
// DB 구조(열 구성)용 이름표. 항목을 추가해도 구조는 그대로라 따로 둡니다.
export const NOTION_SCHEMA_TAG = "notion-schema"

// 화면에 넘겨줄 한 줄(항목)의 모양
export type NotionItem = {
  id: string // Notion 페이지 고유 번호
  title: string // 제목 열의 글자
  status: string | null // 처음 찾은 상태/선택 열 값
  date: string | null // 처음 찾은 날짜 열 값
  url: string // Notion에서 이 페이지를 여는 주소
  lastEditedTime: string // 마지막으로 고친 시각
}

/**
 * 연결한 데이터 소스(DB)의 항목 목록을 최근 수정 순으로 가져옵니다.
 *
 * "use cache": 결과를 잠시 저장해 두고 다시 씁니다. Notion API는 1초에 약 3번만
 * 부를 수 있어서, 페이지를 열 때마다 매번 부르면 금방 막힙니다.
 * (비유: 자주 묻는 질문의 답을 메모해 두고, 메모가 오래되면 그때 다시 물어보기)
 */
export async function getNotionItems(): Promise<NotionItem[]> {
  "use cache"
  cacheLife("minutes") // 약 1분마다 뒤에서 새 데이터로 갱신
  cacheTag(NOTION_ITEMS_TAG) // 글을 추가했을 때 즉시 새로고침할 수 있도록 이름표 붙이기

  const response = await getNotionClient().dataSources.query({
    data_source_id: getServerEnv().NOTION_DATA_SOURCE_ID,
    sorts: [{ timestamp: "last_edited_time", direction: "descending" }],
    page_size: 20, // 예시라서 최근 20개만
  })

  return (
    response.results
      // 결과 중 "속성까지 다 들어 있는 페이지"만 고릅니다.
      .filter(isFullPage)
      .map((page) => ({
        id: page.id,
        title: getTitle(page.properties) || "(제목 없음)",
        status: findFirstSelect(page.properties),
        date: findFirstDate(page.properties),
        url: page.url,
        lastEditedTime: page.last_edited_time,
      }))
  )
}

/**
 * 데이터 소스(DB)에서 "제목 열"의 이름을 찾아 돌려줍니다. (예: "이름", "Name")
 *
 * 새 항목을 만들 때 "어느 열에 제목을 넣을지" 알아야 해서 필요합니다.
 * DB 구조(열 구성)는 거의 바뀌지 않으므로 몇 시간 동안 캐시해 둡니다.
 */
export async function getTitlePropertyName(): Promise<string> {
  "use cache"
  cacheLife("hours")
  cacheTag(NOTION_SCHEMA_TAG)

  const dataSource = await getNotionClient().dataSources.retrieve({
    data_source_id: getServerEnv().NOTION_DATA_SOURCE_ID,
  })
  if (!isFullDataSource(dataSource)) {
    throw new Error(
      "데이터 소스 정보를 다 받지 못했어요. 통합 연결을 확인해 주세요."
    )
  }

  // 열 목록에서 종류가 "title"인 열의 이름(키)을 찾습니다.
  const titleName = Object.entries(dataSource.properties).find(
    ([, property]) => property.type === "title"
  )?.[0]
  if (!titleName) {
    throw new Error("이 데이터 소스에서 제목 열을 찾지 못했어요.")
  }
  return titleName
}
