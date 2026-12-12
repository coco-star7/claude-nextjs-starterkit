// Slack 알림 훅 스크립트
//
// 비유: "택배 기사님" 역할이에요.
//  - Claude가 도구(파일 쓰기, Bash 등)를 쓸 때마다 훅이 이 스크립트를 불러요.
//  - 스크립트는 "무슨 일이 있었는지" 쪽지를 받아서(표준 입력),
//  - 비밀 주소(웹훅)로 Slack 채널에 메시지를 배달해요.
//
// 안전 규칙:
//  - 비밀 주소는 이 파일에 적지 않고 my-app/.env.local 에서만 읽어요.
//  - 어떤 문제가 생겨도 Claude의 작업을 막지 않도록 항상 조용히 끝내요(exit 0).

const fs = require("fs");
const path = require("path");

// 1) .env.local 파일에서 SLACK_WEBHOOK_URL 값을 찾아오는 함수
function readWebhookUrl() {
  // CLAUDE_PROJECT_DIR = 프로젝트 맨 바깥 폴더 (없으면 현재 위치 사용)
  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const envPath = path.join(projectDir, "my-app", ".env.local");

  // 파일이 없으면 주소를 못 찾은 것이므로 null
  if (!fs.existsSync(envPath)) return null;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    // '#'로 시작하는 줄은 설명(주석)이라 건너뜀
    if (line.trim().startsWith("#")) continue;
    // "SLACK_WEBHOOK_URL=값" 형태의 줄을 찾음
    const match = line.match(/^\s*SLACK_WEBHOOK_URL\s*=\s*(.+?)\s*$/);
    if (match) return match[1].replace(/^["']|["']$/g, ""); // 따옴표 제거
  }
  return null;
}

// 2) 훅이 알려준 정보(JSON)로 Slack에 보낼 한국어 메시지를 만드는 함수
function buildMessage(input) {
  const tool = input.tool_name || "알 수 없는 도구";
  const toolInput = input.tool_input || {};

  // 파일을 만들거나 고친 경우: 파일 경로를 보여줌
  if (tool === "Write" || tool === "Edit") {
    const action = tool === "Write" ? "파일 생성/덮어쓰기" : "파일 수정";
    return `📄 ${action}: ${toolInput.file_path || "(경로 없음)"}`;
  }

  // Bash 명령을 실행한 경우: 명령 앞부분만 보여줌 (너무 길면 80자까지)
  if (tool === "Bash") {
    const cmd = String(toolInput.command || "").replace(/\s+/g, " ").slice(0, 80);
    return `💻 Bash 실행: ${cmd}`;
  }

  return `🔔 도구 사용: ${tool}`;
}

// 3) 표준 입력(stdin)으로 들어오는 훅 정보를 모두 읽은 뒤 Slack으로 전송
let raw = "";
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", async () => {
  try {
    const webhookUrl = readWebhookUrl();
    if (!webhookUrl) return; // 주소가 없으면 아무것도 하지 않고 종료

    const input = JSON.parse(raw);
    const text = buildMessage(input);

    // Slack 웹훅은 {"text": "메시지"} 형태의 JSON을 받아요.
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(5000), // 5초 안에 응답 없으면 포기
    });
  } catch (e) {
    // 에러가 나도 Claude 작업에 영향이 없도록 무시
  }
  process.exit(0);
});
