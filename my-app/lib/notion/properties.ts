import type { PageObjectResponse } from "@notionhq/client"

/**
 * Notion 속성(열) 값 꺼내기 도우미 모음.
 *
 * Notion이 돌려주는 데이터는 상자 안에 상자가 겹겹이 든 모양이라 바로 쓰기 어렵습니다.
 *   예) 제목 하나를 꺼내려면 properties.이름.title[0].plain_text ...
 * 그래서 "열 이름을 주면 평범한 값(글자, 날짜, true/false)으로 꺼내 주는" 함수를 모아 두었습니다.
 * (비유: 택배 상자를 대신 뜯어서 물건만 건네주는 직원)
 *
 * 열 이름이 없거나 종류가 다르면 에러 대신 null(값 없음)을 돌려줍니다.
 */

// 한 페이지(DB의 한 줄)가 가진 속성들의 모양
type Properties = PageObjectResponse["properties"]

/** 제목 열의 글자. 제목 열은 DB마다 딱 하나라서 이름을 몰라도 찾을 수 있습니다. */
export function getTitle(properties: Properties): string {
  const titleProperty = Object.values(properties).find(
    (property) => property.type === "title"
  )
  if (titleProperty?.type !== "title") return ""
  return titleProperty.title.map((part) => part.plain_text).join("")
}

/** 텍스트 열(rich_text)의 글자 */
export function getText(properties: Properties, name: string): string | null {
  const property = properties[name]
  if (property?.type !== "rich_text") return null
  return property.rich_text.map((part) => part.plain_text).join("")
}

/** 선택(select) 또는 상태(status) 열에서 고른 항목의 이름 */
export function getSelect(properties: Properties, name: string): string | null {
  const property = properties[name]
  if (property?.type === "select") return property.select?.name ?? null
  if (property?.type === "status") return property.status?.name ?? null
  return null
}

/** 다중 선택(multi_select) 열에서 고른 항목 이름들 */
export function getMultiSelect(properties: Properties, name: string): string[] {
  const property = properties[name]
  if (property?.type !== "multi_select") return []
  return property.multi_select.map((option) => option.name)
}

/** 날짜 열의 시작 날짜 (예: "2026-12-12") */
export function getDate(properties: Properties, name: string): string | null {
  const property = properties[name]
  if (property?.type !== "date") return null
  return property.date?.start ?? null
}

/** 체크박스 열 (체크되어 있으면 true) */
export function getCheckbox(properties: Properties, name: string): boolean {
  const property = properties[name]
  return property?.type === "checkbox" ? property.checkbox : false
}

/** 숫자 열 */
export function getNumber(properties: Properties, name: string): number | null {
  const property = properties[name]
  return property?.type === "number" ? property.number : null
}

/**
 * 이름을 모를 때: 처음 만나는 "상태 또는 선택" 열의 값.
 * 어떤 DB를 연결해도 대시보드 예시가 동작하도록 쓰는 도우미입니다.
 */
export function findFirstSelect(properties: Properties): string | null {
  for (const property of Object.values(properties)) {
    if (property.type === "status") return property.status?.name ?? null
    if (property.type === "select") return property.select?.name ?? null
  }
  return null
}

/** 이름을 모를 때: 처음 만나는 날짜 열의 시작 날짜 */
export function findFirstDate(properties: Properties): string | null {
  for (const property of Object.values(properties)) {
    if (property.type === "date") return property.date?.start ?? null
  }
  return null
}
