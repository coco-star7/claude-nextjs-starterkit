// 이 줄이 있으면, 브라우저용 코드("use client" 파일)에서 이 파일을 불러올 때 빌드가 에러로 멈춥니다.
// 비밀 토큰이 실수로 사용자 브라우저까지 새어 나가는 것을 막는 "출입 금지 표지판"입니다.
import "server-only"

import * as z from "zod"

/**
 * 서버 환경변수 검사 파일.
 *
 * .env.local 에 적은 값을 zod 규칙으로 검사해서, 빠졌거나 모양이 틀리면
 * "무엇이 문제인지" 한국어로 정확히 알려 줍니다.
 * (비유: 출발 전에 "열쇠·지갑·휴대폰 챙겼나?" 확인하는 체크리스트)
 *
 * 새 환경변수가 필요하면:
 *   1. 아래 envSchema 에 규칙을 한 줄 추가하고
 *   2. .env.example 에도 같은 이름을 적어 둡니다.
 */
const envSchema = z.object({
  NOTION_TOKEN: z
    .string(
      "NOTION_TOKEN 이 없어요. .env.local 에 Notion 통합 토큰을 넣어 주세요."
    )
    .min(1, "NOTION_TOKEN 이 비어 있어요."),
  NOTION_DATA_SOURCE_ID: z
    .string(
      "NOTION_DATA_SOURCE_ID 가 없어요. .env.local 에 데이터 소스 ID를 넣어 주세요."
    )
    .min(1, "NOTION_DATA_SOURCE_ID 가 비어 있어요."),
})

// 검사를 통과한 환경변수의 모양(타입). 자동완성이 됩니다.
export type ServerEnv = z.infer<typeof envSchema>

// 한 번 검사한 결과를 기억해 두는 칸 (매번 다시 검사하지 않도록)
let cachedEnv: ServerEnv | undefined

/**
 * 검사를 통과한 환경변수를 돌려줍니다.
 *
 * 파일을 불러오는 순간이 아니라 "이 함수를 부를 때" 검사합니다.
 * 그래서 Notion을 쓰지 않는 페이지는 .env.local 이 없어도 정상 동작합니다.
 */
export function getServerEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv

  const result = envSchema.safeParse(process.env)
  if (!result.success) {
    // 문제가 있는 항목들을 한 줄씩 모아서 보여줍니다.
    const messages = result.error.issues.map((issue) => `- ${issue.message}`)
    throw new Error(
      `환경변수 설정이 올바르지 않아요. (.env.example 참고)\n${messages.join("\n")}`
    )
  }

  cachedEnv = result.data
  return cachedEnv
}
