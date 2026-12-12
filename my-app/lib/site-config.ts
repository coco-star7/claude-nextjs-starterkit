/**
 * 사이트 전체 설정 파일.
 *
 * 사이트 이름, 설명, 메뉴 목록을 이 한 곳에서 관리합니다.
 * 여기만 고치면 헤더 · 푸터 · 사이드바 · 메타데이터(검색엔진용 정보)가 함께 바뀝니다.
 * (비유: 건물의 "안내 간판 원본"을 한 장만 두고, 여러 곳에서 복사해서 보여주는 방식)
 *
 * 새 프로그램을 시작할 때는 name, description부터 바꾸세요.
 */

// 메뉴 한 칸의 모양(틀)을 정의합니다.
export type NavItem = {
  title: string // 화면에 보이는 이름
  href: string // 이동할 주소
}

export const siteConfig = {
  // 사이트 이름 → 헤더 로고, 브라우저 탭 제목에 쓰입니다.
  name: "Notion 스타터킷",
  // 사이트 설명 → 시작 화면과 검색 결과에 보이는 문장입니다.
  description:
    "Notion과 연동되는 프로그램을 빠르게 시작하기 위한 템플릿입니다.",

  // 외부 링크 모음 → SNS, 연락처 등을 이곳에 추가합니다.
  links: {
    github: "https://github.com/coco-star7",
  },

  // 상단 헤더에 보이는 메인 메뉴
  mainNav: [
    { title: "홈", href: "/" },
    { title: "대시보드", href: "/dashboard" },
  ] satisfies NavItem[],

  // 대시보드 왼쪽 사이드바 메뉴 (새 기능 페이지를 만들면 여기에 추가)
  dashboardNav: [
    { title: "개요", href: "/dashboard" },
    { title: "홈으로", href: "/" },
  ] satisfies NavItem[],

  // 푸터(맨 아래 영역) 링크
  footerNav: [{ title: "대시보드", href: "/dashboard" }] satisfies NavItem[],
}
