# AGENTS.md

This file provides guidance to Codex when working with code in this repository. (`CLAUDE.md`와 같은 내용입니다. 함께 고칩니다.)

## 저장소 구조

- git 저장소 루트(`claude-nextjs-starterkit/`)에는 `package.json`이 없습니다. 실제 앱은 **`my-app/`** 안에 있으므로 모든 npm 명령은 `my-app/`에서 실행합니다.
- 이 파일과 `CLAUDE.md`(Claude Code용)는 제목·안내 문장, 그리고 서로를 가리키는 파일 이름만 다르고 나머지는 같습니다. **한쪽을 고치면 다른 쪽도 같이 고칩니다.**
- `docs/`는 사람이 읽는 설명용 HTML(작업 정리 페이지)을 두는 곳이며 앱 코드가 아닙니다.
- `.claude/commands/`(슬래시 명령)와 `.agents/skills/`(같은 명령의 Codex용 복사본)는 앱 코드가 아니라 작업 도구 설정입니다.
- 상위 폴더(`learning/`)의 `AGENTS.md`도 함께 적용됩니다. (한국어 응답·주석, 초보자 눈높이 설명, 삭제/push 전 확인 등)

## 명령어 (`my-app/`에서 실행)

```bash
npm run dev     # 개발 서버 → http://localhost:3000
npm run build   # 배포용 빌드 (타입 오류도 여기서 잡힘)
npm run lint    # ESLint (core-web-vitals + typescript)
npm run typecheck     # 타입 오류만 빠르게 검사 (tsc --noEmit)
npm run format        # prettier로 코드 모양 정리 (.prettierrc: 세미콜론 없음, 2칸)
npm run format:check  # 정리가 필요한 파일이 있는지만 검사
npx shadcn@latest add <부품>   # shadcn 부품 추가 → components/ui/ 에 생성
```

테스트 도구는 설치되어 있지 않습니다. 변경 확인은 `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build`로 합니다. `.claude/hooks/format.cjs`가 Edit/Write 후 자동으로 prettier를 돌리며 `my-app/.prettierrc`를 따릅니다.

- **페이지를 지운 뒤 `Cannot find module '…/page.js'` 빌드 에러**가 나면 대개 `my-app/.next/dev/types`(개발 서버가 만든 옛 임시 타입 파일)가 원인입니다. 이 폴더만 지우고 다시 빌드합니다.
- **Notion 없이 시험하기:** `.env.local`이 없어도 빌드는 통과하고 대시보드에 "설정 필요" 안내가 나옵니다. 가짜 값(`NOTION_TOKEN=fake_token NOTION_DATA_SOURCE_ID=0000…`)을 주고 `npm run build` 후 `npx next start`로 실행하면 실패 안내(목록 오류 카드, 추가 실패 토스트)를 확인할 수 있습니다. 성공 경로(목록 표시·추가)는 진짜 DB와 통합 연결이 있어야만 확인됩니다.

## 가장 중요한 주의점: 이 Next.js는 학습 데이터와 다릅니다

Next.js 16.4 / React 19.3 / Tailwind 4.3 / Zod 4 등 최신 버전입니다. 코드를 쓰기 전에 `my-app/node_modules/next/dist/docs/`의 해당 안내를 먼저 읽고, 폐기(deprecation) 안내를 따릅니다. (`my-app/AGENTS.md`에 같은 규칙이 있으며 `next dev`가 자동으로 다시 만드는 파일입니다.)

## 아키텍처

**라우트 그룹 = 레이아웃 선택.** `my-app/app/` 아래 괄호 폴더는 URL에는 나타나지 않고, 어떤 레이아웃을 쓸지만 정합니다.

- `(marketing)/` — 헤더 + 푸터 (`/` 간단한 시작 화면)
- `(auth)/` — 가운데 카드 (`/login`, 폼 예시일 뿐 실제 인증 없음. 메뉴·헤더 어디에도 링크가 없음. 인증을 붙이면 `site-header.tsx` 주석의 버튼 코드를 되살림)
- `(dashboard)/` — 사이드바 (`/dashboard`: Notion 목록 + 추가 폼, `actions.ts`에 서버 액션)

새 페이지는 원하는 그룹 안에 `폴더/page.tsx`로 만듭니다. 루트 `app/layout.tsx`가 `ThemeProvider`(next-themes, class 방식 다크모드) → `TooltipProvider` → `Toaster`를 전체에 씌웁니다.

**사이트 설정은 `lib/site-config.ts` 한 곳.** 사이트 이름·설명, 헤더(`mainNav`)/사이드바(`dashboardNav`)/푸터(`footerNav`) 메뉴가 모두 여기서 나옵니다. 이름이나 메뉴를 하드코딩하지 말고 이 파일을 고칩니다.

**컴포넌트 폴더 역할** (`my-app/components/`): `ui/`(shadcn 원본 부품), `shared/`(작은 공통 조합), `layout/`(헤더·푸터·사이드바 뼈대), `notion/`(Notion 목록·추가 폼), `forms/`(로그인 폼 예시).

**Notion 연동 층** (`my-app/lib/notion/`): 화면은 Notion 원본 응답을 직접 다루지 않고 이 층이 정리한 타입만 받습니다.

- `client.ts` — `getNotionClient()`(하나만 만들어 공유), `isNotionConfigured()`(에러 없이 설정 여부 확인)
- `properties.ts` — 속성 값 꺼내기(`getTitle`, `getSelect`, `getDate` …). 열이 없거나 종류가 다르면 null
- `queries.ts` — 읽기. `"use cache"` + `cacheLife` + `cacheTag`. 이름표: `NOTION_ITEMS_TAG`(목록), `NOTION_SCHEMA_TAG`(열 구조)
- `mutations.ts` — 쓰기. 제목 열 이름은 `getTitlePropertyName()`으로 자동 탐색
- `schemas.ts` — zod 입력 규칙. 브라우저 폼과 서버 액션이 함께 쓰므로 서버 전용 코드를 넣지 않음

환경변수는 `lib/env.ts`의 `getServerEnv()`로만 읽습니다(호출할 때 zod 검사). 새 변수는 `envSchema`와 `.env.example`에 함께 추가합니다.

**`.env.local`은 두 곳입니다.** Notion 값은 `my-app/.env.local`, Slack 알림 훅(`.claude/hooks/slack-notify.js`)의 `SLACK_WEBHOOK_URL`은 **저장소 루트의 `.env.local`** 에서 읽습니다. 둘 다 `.gitignore`(`my-app/.gitignore`, 루트 `.gitignore`)로 제외됩니다.

## 이 프로젝트만의 규칙

- **`next.config.ts`에 `cacheComponents`와 `partialPrefetching`이 켜져 있습니다.** 레이아웃에서 쿠키 같은 요청별 데이터를 읽으면 `Suspense`가 필요하거나 충돌할 수 있습니다. 그래서 대시보드 사이드바도 쿠키로 열림 상태를 복원하지 않고 기본값으로 시작합니다.
- **Tailwind는 Turbopack 전용 로더로 연결**되어 있습니다(`@tailwindcss/turbopack`, `next.config.ts`의 `turbopack.rules`). PostCSS 설정 파일은 없습니다.
- **shadcn 스타일이 `base-nova`(Base UI 기반)** 입니다. Radix용 예제의 `asChild`는 쓰지 않고 `render={...}`를 씁니다. 링크를 버튼처럼 그릴 때는 `nativeButton={false}`도 함께 줍니다.
  ```tsx
  <Button render={<Link href="/login" />} nativeButton={false}>로그인</Button>
  ```
- **Notion API는 `data_source_id` 방식**입니다(`dataSources.query`, `pages.create({ parent: { data_source_id } })`). 예전 `databases.query` 예제를 쓰지 않습니다.
- **토큰을 다루는 파일에는 `import "server-only"`** 를 둡니다(`lib/env.ts`, `lib/notion/*` 중 schemas 제외). 브라우저 코드에서 불러오면 빌드가 멈춥니다.
- **Notion을 부르는 서버 컴포넌트는 맨 앞에 `await connection()`** 을 둡니다. 없으면 빌드 때 미리 그리다가 Notion 오류(토큰 틀림 등)로 빌드가 실패합니다. 결과는 `"use cache"`로 재사용됩니다.
- **데이터를 바꾼 뒤에는 서버 액션에서 `updateTag(이름표)`** 로 캐시를 비웁니다(`revalidateTag`는 Route Handler 등 다른 곳용). 실패는 `console.error`로 서버에 남기고 화면에는 쉬운 문구만 돌려줍니다.
- 서버 컴포넌트가 기본입니다. 클릭 등 상호작용이 필요한 파일에만 `"use client"`를 붙입니다.
- import 경로 별칭 `@/*`는 `my-app/` 루트를 가리킵니다. (`@/components`, `@/lib`, `@/hooks`)
- 직접 훅을 만들기 전에 `usehooks-ts`에 있는지 먼저 확인합니다.
- 폼은 `react-hook-form` + `zod`, 알림은 `sonner`를 씁니다.

## 코드·커밋 스타일

- 들여쓰기 2칸, TypeScript, Tailwind CSS. 변수·함수명은 영어, **주석·문서·커밋 메시지는 한국어**. 주석은 초보자도 이해하게 비유를 섞어 자세히 답니다.
- 기존 커밋은 `feat: …`, `fix: …` 형태의 접두사 + 한국어 메시지입니다.
