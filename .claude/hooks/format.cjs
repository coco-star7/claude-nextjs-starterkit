// 자동 포맷팅 훅 스크립트 (PostToolUse: Edit|Write 뒤에 실행)
//
// 비유: "교정 담당자" 역할이에요.
//  - Claude가 파일을 고치거나 새로 만들면, 이 스크립트가 곧바로 불려와요.
//  - 고친 파일의 이름표(확장자)를 보고, 코드 파일이면 prettier로 모양을 가지런히 정리해요.
//    (들여쓰기, 따옴표, 줄바꿈 등을 한 가지 규칙으로 통일)
//
// 안전 규칙:
//  - 대상이 아닌 파일은 아무것도 하지 않고 조용히 끝내요.
//  - 어떤 문제가 생겨도 Claude의 작업을 막지 않도록 항상 exit 0 으로 끝내요.
//
// 참고: 파일 이름이 .cjs 인 이유는 "옛날 방식(CommonJS) 자바스크립트"라는 표시예요.
//       이 방식에서는 require() 로 부품을 불러 쓸 수 있어요.

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

// 포맷팅할 파일 종류 (확장자 목록)
const TARGET_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx", ".css", ".json", ".md"];

// 건드리면 안 되는 폴더 (설치된 부품, 빌드 결과물)
const SKIP_FOLDERS = ["node_modules", ".next"];

// 표준 입력(stdin)으로 들어오는 훅 정보(JSON)를 모두 읽은 뒤 실행
let raw = "";
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", () => {
  try {
    const input = JSON.parse(raw);

    // 1) 방금 고친(만든) 파일의 경로를 꺼냄. 없으면 할 일이 없으니 종료
    const filePath = input.tool_input && input.tool_input.file_path;
    if (!filePath) return;

    // 2) 대상 확장자가 아니면 종료 (예: .txt, .png)
    const ext = path.extname(filePath).toLowerCase();
    if (!TARGET_EXTENSIONS.includes(ext)) return;

    // 3) 파일이 실제로 존재하는지 확인 (없으면 포맷할 수 없음)
    if (!fs.existsSync(filePath)) return;

    // 4) node_modules, .next 안의 파일은 건드리지 않음
    const parts = path.resolve(filePath).split(path.sep);
    if (parts.some((part) => SKIP_FOLDERS.includes(part))) return;

    // 5) prettier 를 실행할 위치 정하기
    //    - prettier 는 my-app 에 설치돼 있으므로, 파일이 my-app 안에 있으면 거기서 실행
    //    - 그 밖의 파일은 프로젝트 맨 바깥 폴더에서 실행 (npx 가 필요하면 내려받음)
    const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
    const appDir = path.join(projectDir, "my-app");
    const inApp = path.resolve(filePath).startsWith(path.resolve(appDir) + path.sep);
    const workDir = inApp ? appDir : projectDir;

    // 6) npx prettier --write "<파일>" 실행
    //    - Windows 에서는 npx 가 npx.cmd 라서 shell: true 로 실행해야 해요.
    //    - 파일 경로에 공백이 있을 수 있어 큰따옴표로 감싸요.
    spawnSync(`npx prettier --write "${filePath}"`, {
      cwd: workDir,
      shell: true,
      stdio: "ignore", // prettier 의 출력은 화면에 띄우지 않음
      timeout: 30000, // 30초 안에 안 끝나면 포기
    });
  } catch (e) {
    // 에러가 나도 Claude 작업에 영향이 없도록 무시
  }
  process.exit(0);
});
