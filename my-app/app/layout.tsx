import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 검색엔진·브라우저 탭에 보이는 정보. 값은 lib/site-config.ts에서 가져옵니다.
// template: 하위 페이지가 title을 "예제"로 정하면 탭에는 "예제 | 스타터킷"으로 표시됩니다.
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: 테마 때문에 서버가 만든 html과 브라우저의 html class가
    // 달라지는 것은 정상이라, 그 경고만 끕니다. (next-themes 공식 사용법)
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 다크모드: class 방식("dark" 클래스를 붙임), 기본값은 사용자 컴퓨터 설정(system) */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* 툴팁(마우스를 올리면 뜨는 설명)이 동작하려면 앱 전체를 감싸야 합니다. */}
          <TooltipProvider>{children}</TooltipProvider>
          {/* 토스트 알림이 뜨는 자리 */}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
