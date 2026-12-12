# Notion 스타터킷

Notion과 연동되는 프로그램을 빠르게 시작하기 위한 Next.js 템플릿입니다.
Notion 데이터베이스를 **읽고(목록 보기) · 쓰고(새 항목 추가)** 하는 예시가 대시보드에 들어 있습니다.

## 기술 스택

| 역할        | 사용한 것                                  |
| ----------- | ------------------------------------------ |
| 프레임워크  | Next.js 16 (App Router, Cache Components)  |
| 언어        | TypeScript                                 |
| 스타일      | Tailwind CSS 4                             |
| UI 부품     | shadcn/ui (base-nova 스타일, Base UI 기반) |
| Notion 연결 | @notionhq/client (공식 SDK)                |
| 폼 / 검증   | react-hook-form + zod                      |
| 토스트 알림 | sonner                                     |
| 아이콘      | lucide-react                               |
| 다크모드    | next-themes                                |
| 코드 정리   | prettier                                   |

## 시작하기

### 1. 설치와 실행

```bash
npm install     # 패키지 설치
npm run dev     # 개발 서버 실행 → http://localhost:3000
```

Notion 설정 없이도 실행됩니다. 이때 대시보드에는 "Notion 설정이 필요해요" 안내가 보입니다.

### 2. Notion 연결하기

1. https://www.notion.so/profile/integrations 에서 **내부 통합**을 만들고 토큰을 복사합니다.
2. 연결할 Notion 데이터베이스 페이지 오른쪽 위 `···` → **연결(Connections)** 에서 1번 통합을 추가합니다.
   (이걸 빠뜨리면 토큰이 맞아도 "찾을 수 없음" 오류가 납니다)
3. 데이터베이스 설정에서 **데이터 소스 ID**를 복사합니다.
4. `.env.example`을 복사해 `.env.local`을 만들고 두 값을 채웁니다.

```bash
NOTION_TOKEN=ntn_...
NOTION_DATA_SOURCE_ID=...
```

5. 개발 서버를 껐다 켜면 대시보드에 목록과 "추가" 입력창이 나타납니다.

> `.env.local`은 git에 올라가지 않습니다. 토큰은 비밀번호와 같으니 채팅·코드에 붙여 넣지 마세요.

## 명령어

| 명령                   | 하는 일                                 |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | 개발 서버                               |
| `npm run build`        | 배포용 빌드 (타입 오류도 여기서 잡힘)   |
| `npm run lint`         | 코드 규칙 검사 (ESLint)                 |
| `npm run typecheck`    | 빌드 없이 타입 오류만 빠르게 검사       |
| `npm run format`       | 코드 모양 자동 정리 (prettier)          |
| `npm run format:check` | 정리가 필요한 파일이 있는지 검사만 하기 |

## 폴더 구조

```
app/
├─ layout.tsx              전체 공통 틀 (다크모드, 토스트)
├─ not-found.tsx / error.tsx / loading.tsx
├─ (marketing)/            헤더 + 푸터
│  └─ page.tsx             시작 화면 ("/")
├─ (auth)/login/           로그인 폼 예시 ("/login", 실제 인증은 없음)
└─ (dashboard)/dashboard/  사이드바 레이아웃 ("/dashboard")
   ├─ page.tsx             Notion 목록 + 추가 폼
   └─ actions.ts           서버 액션 (Notion에 쓰기)

components/
├─ ui/                     shadcn 부품
├─ shared/                 작은 공통 조합 (빈 화면 안내, 테마 토글 ...)
├─ layout/                 헤더 · 푸터 · 사이드바
├─ notion/                 Notion 화면 부품 (목록, 추가 폼)
└─ forms/                  폼 예시 (로그인)

lib/
├─ site-config.ts          사이트 이름 · 메뉴 (여기만 고치면 전체 반영)
├─ env.ts                  환경변수 검사 (서버 전용)
├─ utils.ts                cn (클래스 합치기)
└─ notion/
   ├─ client.ts            Notion 연결 도구 (서버 전용)
   ├─ properties.ts        Notion 속성 값 꺼내기 도우미
   ├─ queries.ts           읽기 (캐시 포함)
   ├─ mutations.ts         쓰기
   └─ schemas.ts           입력 규칙 (브라우저 · 서버 공용)
```

## Notion 데이터가 흐르는 길

**읽기:** `page.tsx` → `NotionItemList` → `getNotionItems()` (캐시 약 1분) → Notion

**쓰기:** `CreateItemForm`(브라우저 검사) → `createItemAction`(서버 재검사) → `createNotionItem()` → Notion → `updateTag`로 목록 캐시 즉시 갱신

## 새 프로그램을 만들 때 고칠 곳

1. `lib/site-config.ts` — 이름, 설명, 메뉴
2. `lib/notion/queries.ts` — `NotionItem` 모양과 가져올 열 (예: `getSelect(page.properties, "상태")`)
3. `lib/notion/schemas.ts` + `mutations.ts` — 입력받을 열과 저장 방식
4. 새 화면은 `app/(dashboard)/` 아래 `폴더/page.tsx`로 만들고 `dashboardNav`에 메뉴 추가

## 알아둘 점

- **토큰은 서버에서만.** `lib/env.ts`, `lib/notion/*`(schemas 제외)는 `import "server-only"`가 있어 브라우저 코드에서 불러오면 빌드가 멈춥니다.
- **캐시.** Notion API는 초당 약 3회만 부를 수 있어 읽기 함수에 `"use cache"`를 씁니다. 데이터를 바꾼 뒤에는 서버 액션에서 `updateTag(이름표)`로 캐시를 비웁니다.
- **`connection()`.** Notion 목록 부품은 빌드 때 미리 그리지 않고 방문할 때 그립니다. 그래서 빌드가 Notion 상태(토큰 오류 등)에 영향을 받지 않습니다.
- **shadcn은 Base UI 방식**이라 `asChild` 대신 `render={...}`를 씁니다.

```tsx
<Button render={<Link href="/login" />} nativeButton={false}>
  로그인
</Button>
```
