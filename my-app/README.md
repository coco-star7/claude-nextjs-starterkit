# Next.js 스타터킷

빠르게 웹 개발을 시작할 수 있도록 만든 스타터킷입니다.
검증된 라이브러리를 최대한 활용하고, 직접 만든 코드는 최소로 유지했습니다.

## 기술 스택

| 역할        | 사용한 것                                  |
| ----------- | ------------------------------------------ |
| 프레임워크  | Next.js 16 (App Router)                    |
| 언어        | TypeScript                                 |
| 스타일      | Tailwind CSS 4                             |
| UI 부품     | shadcn/ui (base-nova 스타일, Base UI 기반) |
| 아이콘      | lucide-react                               |
| 다크모드    | next-themes                                |
| 훅 모음     | usehooks-ts                                |
| 폼 / 검증   | react-hook-form + zod                      |
| 토스트 알림 | sonner                                     |

## 시작하기

```bash
npm install     # 패키지 설치
npm run dev     # 개발 서버 실행 → http://localhost:3000
npm run build   # 배포용 빌드
npm run lint    # 코드 검사
```

## 폴더 구조

```
app/
├─ layout.tsx            전체 공통 틀 (한국어, 다크모드, 토스트)
├─ not-found.tsx         404 화면
├─ error.tsx             오류 화면
├─ loading.tsx           로딩 화면
├─ (marketing)/          헤더 + 푸터가 있는 일반 페이지
│  ├─ page.tsx           홈 ("/")
│  └─ examples/          컴포넌트 예제 ("/examples")
├─ (auth)/               가운데 카드 레이아웃
│  └─ login/             로그인 ("/login")
└─ (dashboard)/          사이드바 레이아웃
   └─ dashboard/         대시보드 ("/dashboard")

components/
├─ ui/                   shadcn 부품 (button, card, input ...)
├─ shared/               작은 공통 조합 (테마 토글, 로고, 페이지 제목 ...)
├─ layout/               화면 뼈대 (헤더, 푸터, 사이드바 ...)
├─ sections/             페이지 한 덩어리 (Hero, Features, CTA)
└─ forms/                폼 (로그인 폼)

hooks/                   shadcn이 만든 훅 (usehooks-ts 기반)
lib/
├─ utils.ts              cn (클래스 합치기 도구)
└─ site-config.ts        사이트 이름 · 메뉴 목록 (여기만 고치면 전체 반영)
```

폴더 이름의 `(marketing)`처럼 괄호가 있으면 주소에는 나타나지 않고, 같은 레이아웃을 쓰는 페이지끼리 묶는 용도입니다.

## 자주 하는 작업

**사이트 이름 · 메뉴 바꾸기** → `lib/site-config.ts` 한 곳만 수정합니다.

**새 페이지 추가** → 원하는 레이아웃 폴더 안에 `폴더이름/page.tsx`를 만듭니다.
예: `app/(marketing)/pricing/page.tsx` → `/pricing`

**shadcn 부품 추가** → 필요한 부품만 설치합니다.

```bash
npx shadcn@latest add table accordion
```

설치 후에는 `components/ui/`에 생긴 파일을 열어 사용법을 확인하세요.
이 프로젝트는 Base UI 방식이라, shadcn 문서 예제의 `asChild` 대신 `render={...}`를 씁니다.

```tsx
// 링크를 버튼 모양으로 그리기
<Button render={<Link href="/login" />} nativeButton={false}>
  로그인
</Button>
```

**훅이 필요할 때** → 직접 만들기 전에 [usehooks-ts](https://usehooks-ts.com)에서 먼저 찾아보세요.

## 알아둘 점

- `next.config.ts`에 `cacheComponents`가 켜져 있습니다. 레이아웃에서 쿠키 같은 요청별 데이터를 읽으면 `Suspense`가 필요해질 수 있습니다.
- 서버 컴포넌트가 기본입니다. 클릭 같은 상호작용이 필요한 파일에만 맨 위에 `"use client"`를 붙입니다.
