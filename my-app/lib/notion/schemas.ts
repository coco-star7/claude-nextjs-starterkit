import * as z from "zod"

/**
 * Notion에 보낼 입력값의 규칙(스키마) 모음.
 *
 * 이 파일은 브라우저(폼)와 서버(Server Action) 양쪽에서 함께 씁니다.
 *  - 브라우저: 입력하는 즉시 에러 문구를 보여주기 위해
 *  - 서버: 브라우저 검사를 건너뛴 이상한 요청이 와도 다시 막기 위해
 * (비유: 입구 안내원과 금고 경비원이 "같은 규칙표"를 들고 이중으로 확인)
 *
 * 그래서 이 파일에는 비밀값이나 서버 전용 코드를 넣으면 안 됩니다.
 */
export const createItemSchema = z.object({
  title: z
    .string()
    .trim() // 앞뒤 빈칸 제거
    .min(1, "제목을 입력해 주세요.")
    .max(200, "제목은 200자 이하로 입력해 주세요."),
})

// 위 규칙에서 자동으로 만들어지는 입력값의 모양(타입)
export type CreateItemValues = z.infer<typeof createItemSchema>
