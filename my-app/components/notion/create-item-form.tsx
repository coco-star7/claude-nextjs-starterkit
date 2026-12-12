"use client"

import { useTransition } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { createItemAction } from "@/app/(dashboard)/dashboard/actions"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { createItemSchema, type CreateItemValues } from "@/lib/notion/schemas"

/**
 * Notion에 새 항목을 추가하는 폼. (로그인 폼과 같은 react-hook-form + zod 방식)
 *
 * 흐름: 입력 → 브라우저에서 규칙 검사 → 서버 액션 호출 → 결과를 토스트(알림)로 표시
 * 버튼을 누르면 클릭에 반응해야 하므로 "use client"(브라우저에서 동작)가 필요합니다.
 */
export function CreateItemForm() {
  // isPending: 서버에 저장하는 중인지 여부 (그동안 버튼을 잠가 두 번 누르기 방지)
  const [isPending, startTransition] = useTransition()

  const form = useForm<CreateItemValues>({
    resolver: zodResolver(createItemSchema),
    defaultValues: { title: "" },
  })

  // 규칙 검사를 통과했을 때만 실행됩니다.
  function onSubmit(values: CreateItemValues) {
    startTransition(async () => {
      const result = await createItemAction(values)
      if (result.ok) {
        toast.success("Notion에 추가했어요!", { description: values.title })
        form.reset() // 입력창 비우기
      } else {
        toast.error(result.message)
      }
    })
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <Controller
        name="title"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="flex-1">
            {/* sr-only: 화면에는 숨기고 화면 낭독기(시각장애인용)에만 읽히는 라벨 */}
            <FieldLabel htmlFor="create-item-title" className="sr-only">
              새 항목 제목
            </FieldLabel>
            <Input
              {...field}
              id="create-item-title"
              placeholder="새 항목 제목을 입력하세요"
              autoComplete="off"
              disabled={isPending}
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "추가하는 중…" : "추가"}
      </Button>
    </form>
  )
}
