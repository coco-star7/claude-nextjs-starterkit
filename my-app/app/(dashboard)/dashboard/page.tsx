import type { Metadata } from "next"
import { Activity, CreditCard, DollarSign, Users } from "lucide-react"

import { PageHeader } from "@/components/shared/page-header"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// 이 페이지의 브라우저 탭 제목: "대시보드 | 스타터킷"
export const metadata: Metadata = { title: "대시보드" }

// 화면 확인용 가짜 데이터입니다. 실제 서비스에서는 서버/DB에서 가져온 값으로 바꾸세요.
const stats = [
  {
    title: "총 매출",
    value: "₩12,345,000",
    note: "지난달 대비 +12%",
    icon: DollarSign,
  },
  {
    title: "신규 가입자",
    value: "+2,350",
    note: "지난달 대비 +18%",
    icon: Users,
  },
  {
    title: "주문 건수",
    value: "+12,234",
    note: "지난달 대비 +5%",
    icon: CreditCard,
  },
  { title: "활성 사용자", value: "573", note: "최근 1시간", icon: Activity },
]

/** 대시보드 페이지: 요약 카드 4개와 최근 활동 영역을 보여주는 샘플입니다. */
export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="대시보드"
        description="서비스 현황을 한눈에 확인하세요."
      />

      {/* 모바일 1칸 → 태블릿 2칸 → 데스크톱 4칸 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ title, value, note, icon: Icon }) => (
          <Card key={title}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardDescription>{title}</CardDescription>
                <Icon className="size-4 text-muted-foreground" />
              </div>
              <CardTitle className="text-2xl">{value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{note}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
          <CardDescription>
            이 영역에 표나 목록을 넣어 확장하세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          아직 표시할 활동이 없습니다.
        </CardContent>
      </Card>
    </>
  )
}
