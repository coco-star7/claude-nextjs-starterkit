import "server-only"

import { getServerEnv } from "@/lib/env"
import { getNotionClient } from "@/lib/notion/client"
import { getTitlePropertyName } from "@/lib/notion/queries"

/**
 * Notion에 데이터를 "쓰는" 함수 모음. (만들기·고치기·지우기)
 *
 * 읽기(queries.ts)와 쓰기(mutations.ts)를 나눠 두면,
 * "데이터를 바꾸는 코드가 어디 있지?"를 찾기 쉬워집니다.
 * (비유: 도서관의 "열람실"과 "반납·등록 창구"를 따로 두는 것)
 */

/** 연결한 데이터 소스(DB)에 제목만 있는 새 항목(페이지) 한 줄을 만듭니다. */
export async function createNotionItem(title: string): Promise<void> {
  const titlePropertyName = await getTitlePropertyName()

  await getNotionClient().pages.create({
    // 부모 = 이 항목이 들어갈 데이터 소스
    parent: { data_source_id: getServerEnv().NOTION_DATA_SOURCE_ID },
    properties: {
      // [열 이름]: 값  ← 제목 열에 글자를 넣습니다.
      [titlePropertyName]: {
        title: [{ text: { content: title } }],
      },
    },
  })
}
