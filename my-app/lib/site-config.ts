/**
 * 사이트 전체 설정 파일.
 *
 * 사이트 이름, 설명, 메뉴 목록을 이 한 곳에서 관리합니다.
 * 여기만 고치면 헤더 · 푸터 · 사이드바 · 메타데이터(검색엔진용 정보)가 함께 바뀝니다.
 * (비유: 건물의 "안내 간판 원본"을 한 장만 두고, 여러 곳에서 복사해서 보여주는 방식)
 */

// 메뉴 한 칸의 모양(타입)을 정의합니다.
export type NavItem = {
  title: string // 화면에 보이는 이름
  href: string // 이동할 주소
}

// 홈 화면의 "항목 카드 섹션" 한 칸의 모양(타입)을 정의합니다.
// (비유: 책의 "장(章)" 하나 — 장 번호(id), 제목, 소개 문장)
export type SectionItem = {
  id: string // 섹션을 구분하는 이름. 주소의 #뒤에 붙고, 나중에 DB의 section 칸 값으로도 쓰입니다.
  title: string // 섹션 제목
  description: string // 제목 아래 보이는 한 줄 설명
}

// 카드 항목을 모아 보여주는 섹션 목록.
// 섹션을 늘리고 싶으면 아래 배열에 한 줄만 추가하면 됩니다.
// (소개·연락 섹션은 카드 목록이 아니라 따로 꾸미기 때문에 여기에 넣지 않았습니다)
export const sections = [
  {
    id: "ai",
    title: "AI 학습 · 프로젝트",
    description: "AI를 배우며 만든 프로젝트와 학습 기록을 정리했습니다.",
  },
  {
    id: "experience",
    title: "개인 경험",
    description: "해 본 활동과 경험, 그 속에서 배운 점을 정리했습니다.",
  },
  {
    id: "skills",
    title: "기술 스택",
    description: "사용해 본 기술과 도구를 모아 두었습니다.",
  },
] satisfies SectionItem[]

export const siteConfig = {
  // 사이트 이름 — 헤더 로고, 브라우저 탭 제목에 쓰입니다.
  name: "INSEO_포트폴리오",
  // 사이트 설명 — 검색 결과에 보이는 문장입니다.
  description: "개인프로젝트를 정리한 포트폴리오입니다.",

  // 외부 링크 모음 — SNS, 연락처 등을 이곳에 추가합니다.
  links: {
    // GitHub 주소 (git 사용자명으로 추정한 값이라 틀리면 수정해 주세요)
    github: "https://github.com/coco-star7",
  },

  // 상단 헤더에 보이는 메인 메뉴
  // 홈 + 섹션 목록(sections)에서 자동으로 만든 섹션 이동 메뉴 + 연락
  // (href가 "/#ai"처럼 "/"로 시작하므로 다른 페이지에서도 홈의 해당 섹션으로 이동합니다)
  mainNav: [
    { title: "홈", href: "/" },
    ...sections.map((section) => ({
      title: section.title,
      href: `/#${section.id}`,
    })),
    { title: "연락", href: "/#contact" },
  ] satisfies NavItem[],

  // 대시보드 왼쪽 사이드바 메뉴
  dashboardNav: [
    { title: "개요", href: "/dashboard" },
    { title: "홈으로", href: "/" },
  ] satisfies NavItem[],

  // 푸터(맨 아래 영역) 링크
  footerNav: [
    { title: "예제", href: "/examples" },
    { title: "로그인", href: "/login" },
  ] satisfies NavItem[],
}
