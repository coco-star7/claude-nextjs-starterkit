import { Cta } from "@/components/sections/cta"
import { EntrySection, type Entry } from "@/components/sections/entry-section"
import { Hero } from "@/components/sections/hero"
import { sections } from "@/lib/site-config"

/**
 * 임시(예시) 카드 데이터.
 * 화면이 잘 나오는지 먼저 확인하려고 코드 안에 직접 적어 둔 내용입니다.
 * 나중에 DB(저장소)에서 가져오는 방식으로 바꾸면 이 부분은 지워집니다.
 * 왼쪽 이름(ai, experience, skills)은 site-config.ts의 섹션 id와 같아야 합니다.
 * (비유: 우편함 번호와 같은 번호의 우편물만 그 칸에 들어가는 방식)
 */
const tempEntries: Record<string, Entry[]> = {
  ai: [
    {
      id: "ai-1",
      title: "AI 강의 학습 DB",
      description: "강의를 듣고 이해한 내용만 골라 정리한 나만의 학습 기록입니다.",
      tags: ["Claude", "학습"],
    },
    {
      id: "ai-2",
      title: "Next.js 스타터킷",
      description: "Claude Code와 함께 만든 웹 개발 시작 템플릿입니다.",
      tags: ["Next.js", "TypeScript"],
    },
  ],
  experience: [
    {
      id: "exp-1",
      title: "경험 제목 예시",
      description: "어떤 일을 했고 무엇을 배웠는지 여기에 적습니다.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      title: "웹 프론트엔드",
      description: "React, Next.js, Tailwind CSS를 배우며 사용하고 있습니다.",
      tags: ["React", "Next.js", "Tailwind"],
    },
  ],
}

/**
 * 홈 페이지("/"). 섹션 부품을 위에서 아래로 쌓기만 합니다.
 * (레고처럼 조립하는 방식이라, 순서를 바꾸거나 빼기가 쉽습니다)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      {/* sections 목록(site-config.ts)을 돌면서 섹션을 하나씩 그립니다.
          섹션을 추가하면 이 줄은 고치지 않아도 자동으로 늘어납니다. */}
      {sections.map((section) => (
        <EntrySection
          key={section.id}
          section={section}
          entries={tempEntries[section.id] ?? []}
        />
      ))}
      <Cta />
    </>
  )
}
