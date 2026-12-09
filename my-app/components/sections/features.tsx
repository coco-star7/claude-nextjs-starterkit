import {
  LayoutDashboard,
  Moon,
  Palette,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// 기능 카드에 보여줄 내용 목록. 항목을 추가/수정하면 카드가 자동으로 늘어납니다.
const features = [
  {
    icon: Zap,
    title: "Next.js App Router",
    description: "서버 컴포넌트와 폴더 기반 라우팅으로 빠르고 단순하게 시작합니다.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS + shadcn/ui",
    description: "검증된 UI 부품을 가져다 쓰고, 코드는 내 프로젝트 안에서 자유롭게 고칩니다.",
  },
  {
    icon: Moon,
    title: "다크모드",
    description: "next-themes로 밝게·어둡게·시스템 설정을 지원하고 새로고침해도 유지됩니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description: "헤더, 모바일 메뉴, 사이드바가 화면 크기에 맞게 바뀝니다.",
  },
  {
    icon: ShieldCheck,
    title: "폼 검증",
    description: "react-hook-form과 zod 조합으로 입력값을 안전하게 검사합니다.",
  },
  {
    icon: LayoutDashboard,
    title: "레이아웃 3종",
    description: "마케팅, 대시보드, 인증 레이아웃이 미리 준비되어 있습니다.",
  },
]

/**
 * Features 섹션: 스타터킷이 제공하는 기능을 카드 격자로 보여줍니다.
 * 화면 크기별 칸 수: 모바일 1칸 → 태블릿 2칸 → 데스크톱 3칸
 */
export function Features() {
  return (
    <section className="border-t bg-muted/30 py-16 sm:py-20">
      <Container>
        <div className="mb-10 space-y-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight">포함된 기능</h2>
          <p className="text-muted-foreground">
            어떤 웹사이트에서든 필요한 기본기를 미리 갖췄습니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 size-6 text-primary" />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
