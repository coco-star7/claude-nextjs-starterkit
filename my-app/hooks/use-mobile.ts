import { useMediaQuery } from "usehooks-ts"

// 모바일로 판단하는 화면 너비 기준(px). 768px 미만이면 모바일입니다.
// Tailwind의 `md` 구간(768px)과 같은 기준이라 CSS와 동작이 어긋나지 않습니다.
const MOBILE_BREAKPOINT = 768

/**
 * 현재 화면이 모바일 크기인지 알려주는 훅(hook, 화면 상태를 알려주는 도구).
 *
 * 직접 구현하지 않고 검증된 라이브러리 `usehooks-ts`의 `useMediaQuery`를 감쌌습니다.
 * - shadcn `sidebar.tsx`가 이 파일의 `useIsMobile`을 가져다 쓰므로 이름은 그대로 둡니다.
 * - `initializeWithValue: false`: 서버가 그린 화면과 브라우저의 첫 화면을 똑같이 맞춰서
 *   "hydration 불일치"(서버와 브라우저 화면이 달라서 나는 경고)를 막습니다.
 */
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    defaultValue: false,
    initializeWithValue: false,
  })
}
