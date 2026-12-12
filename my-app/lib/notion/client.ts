// 서버 전용 파일: 브라우저용 코드에서 불러오면 빌드가 멈춥니다. (토큰 유출 방지)
import "server-only"

import { Client } from "@notionhq/client"

import { getServerEnv } from "@/lib/env"

/**
 * Notion 연결 도구(클라이언트) 보관 파일.
 *
 * Notion과 대화하려면 "토큰(출입증)"을 든 클라이언트가 필요합니다.
 * 앱 전체에서 클라이언트를 하나만 만들어 같이 씁니다.
 * (비유: 사무실에 전화기 한 대를 두고 모두가 그 전화기로 Notion에 연락하는 방식)
 */

// 만든 클라이언트를 기억해 두는 칸
let notionClient: Client | undefined

/** Notion 클라이언트를 돌려줍니다. 처음 부를 때 한 번만 만듭니다. */
export function getNotionClient(): Client {
  if (!notionClient) {
    notionClient = new Client({ auth: getServerEnv().NOTION_TOKEN })
  }
  return notionClient
}

/**
 * Notion 환경변수가 채워져 있는지 "에러 없이" 확인합니다.
 * 화면에서 "설정 안내"를 보여줄지, "실제 목록"을 보여줄지 고를 때 씁니다.
 */
export function isNotionConfigured(): boolean {
  return Boolean(process.env.NOTION_TOKEN && process.env.NOTION_DATA_SOURCE_ID)
}
