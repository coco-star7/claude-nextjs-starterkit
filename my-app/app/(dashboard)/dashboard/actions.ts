"use server"

import { updateTag } from "next/cache"

import { createNotionItem } from "@/lib/notion/mutations"
import { NOTION_ITEMS_TAG } from "@/lib/notion/queries"
import { createItemSchema } from "@/lib/notion/schemas"

/**
 * 서버 액션(Server Action) 모음.
 *
 * "use server" 가 붙은 함수는 브라우저의 폼에서 불러도 실제로는 서버에서 실행됩니다.
 * 그래서 Notion 토큰을 브라우저에 보내지 않고도 Notion에 쓸 수 있습니다.
 * (비유: 손님(브라우저)은 주문서만 내고, 금고 열쇠가 필요한 일은 주방(서버)에서 처리)
 */

// 폼에 돌려줄 결과 모양: 성공 여부 + 화면에 띄울 문구
export type ActionResult = { ok: true } | { ok: false; message: string }

/** 새 항목 추가: 입력 검사 → Notion에 저장 → 목록 캐시 새로고침 */
export async function createItemAction(input: unknown): Promise<ActionResult> {
  // 1) 서버에서도 한 번 더 검사합니다. (브라우저 검사는 우회될 수 있어서)
  const parsed = createItemSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message }
  }

  // 2) Notion에 저장합니다.
  try {
    await createNotionItem(parsed.data.title)
  } catch (error) {
    // 자세한 원인은 서버 로그에만 남기고, 화면엔 쉬운 문구만 보냅니다.
    console.error("[Notion] 항목을 추가하지 못했어요:", error)
    return {
      ok: false,
      message: "Notion에 저장하지 못했어요. 토큰과 통합 연결을 확인해 주세요.",
    }
  }

  // 3) 목록 캐시를 바로 버려서, 방금 추가한 항목이 다음 화면에 보이게 합니다.
  updateTag(NOTION_ITEMS_TAG)
  return { ok: true }
}
