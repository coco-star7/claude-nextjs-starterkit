import type { Metadata } from "next"
import { Info } from "lucide-react"

import { Container } from "@/components/layout/container"
import { PageHeader } from "@/components/shared/page-header"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToastDemo } from "./toast-demo"

export const metadata: Metadata = { title: "예제" }

// 셀렉트 목록. { 값: 화면에 보일 이름 } 형태입니다.
const languages = { ko: "한국어", en: "English", ja: "日本語" }

/** 설치한 shadcn 부품을 한 화면에서 눈으로 확인하는 쇼케이스 페이지입니다. */
export default function ExamplesPage() {
  return (
    <Container className="space-y-10 py-10">
      <PageHeader
        title="컴포넌트 예제"
        description="설치된 UI 부품을 한눈에 확인하세요."
      />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">버튼 · 배지</h2>
        <div className="flex flex-wrap items-center gap-2">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="outline">외곽선</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="destructive">삭제</Button>
          <Badge>배지</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">외곽선</Badge>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">입력 요소</h2>
        <div className="grid max-w-md gap-4">
          <div className="grid gap-2">
            <Label htmlFor="ex-name">이름</Label>
            <Input id="ex-name" placeholder="홍길동" />
          </div>
          <Select defaultValue="ko" items={languages}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(languages).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Checkbox id="ex-terms" />
            <Label htmlFor="ex-terms">약관에 동의합니다</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="ex-notice" />
            <Label htmlFor="ex-notice">알림 받기</Label>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">탭</h2>
        <Tabs defaultValue="account" className="max-w-md">
          <TabsList>
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="password">비밀번호</TabsTrigger>
          </TabsList>
          <TabsContent value="account">계정 설정 내용이 여기에 들어갑니다.</TabsContent>
          <TabsContent value="password">비밀번호 변경 내용이 여기에 들어갑니다.</TabsContent>
        </Tabs>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">알림 박스 · 다이얼로그 · 토스트</h2>
        <Alert className="max-w-md">
          <Info />
          <AlertTitle>알려드려요</AlertTitle>
          <AlertDescription>중요한 안내 문구를 이곳에 보여줍니다.</AlertDescription>
        </Alert>
        <div className="flex flex-wrap gap-2">
          {/* 다이얼로그: 화면 위에 뜨는 팝업창. 트리거(여는 버튼)는 render로 버튼 모양을 지정합니다. */}
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              다이얼로그 열기
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>정말 진행할까요?</DialogTitle>
                <DialogDescription>
                  팝업창 예시입니다. 오른쪽 위 X 버튼이나 바깥을 눌러 닫을 수 있어요.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <ToastDemo />
      </section>
    </Container>
  )
}
