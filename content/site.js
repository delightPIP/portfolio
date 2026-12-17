// 사이트 공통 내용. 문장과 숫자의 근거는 brand.md, docs/02_역량매트릭스.md 에 있다.
export const site = {
  name: "김태인",
  role: "프로덕트 오너 (PO)",
  // brand.md 한 줄 소개 — 1안(잠정). 확정되면 이 줄만 바꾼다.
  tagline: "만들 줄 아는 PO. 무엇을 뺄지부터 정하고 출시까지 갑니다.",
  background: "앱·웹 개발 5년 8개월 뒤, 무엇을 만들지 정하는 일로 옮겼습니다.",
  strengths: [
    {
      title: "묻고 나서 정하기",
      body: "설문 12명의 답을 보고 먼저 만들 기능의 순서를 바꿨습니다.",
      source: "grep",
    },
    {
      title: "출시까지 끌고 가기",
      body: "DoDay를 iOS · iPad · Mac App Store에 공개했고, grep은 8일 만에 데모를 발표했습니다.",
      source: "DoDay · grep",
    },
    {
      title: "AI 에이전트를 팀처럼",
      body: "AI에게 맡긴 일 158건을 기록하고, AI 추천을 고르지 않은 결정도 남겼습니다.",
      source: "grep",
    },
  ],
  about: [
    "앱과 웹을 5년 8개월 동안 개발했습니다. 넘겨받은 기능을 아무도 쓰지 않는다는 것을 알게 된 뒤로, 어떻게 만들지보다 무엇을 만들지에 관심이 생겼습니다.",
    "지금은 만들기 전에 먼저 묻습니다. 설문과 대화로 가설을 확인하고, 답이 다르면 순서를 바꾸거나 가설을 버립니다. 정한 것은 누가 왜 정했는지 문서로 남깁니다.",
    "아직 못 한 것도 있습니다. 출시한 뒤 사용 숫자를 보고 고친 경험이 없습니다. 최종 프로젝트에서 이 칸을 채웁니다.",
  ],
  tools: [
    { label: "기획과 분석", items: "Google Forms, Figma, Notion, GitHub Issues와 PR(코드 변경 요청)" },
    { label: "AI", items: "Claude Code — 역할별 에이전트를 운영하고, 반복되는 PO 업무를 스킬 12종으로 만들어 씁니다. ChatGPT — 아이디어 정리, 문장 다듬기" },
    { label: "AI를 쓰는 원칙", items: "초안과 점검은 AI에게 맡기고, 범위와 우선순위는 직접 정합니다. 누가 정했는지 기록에 구분해 적습니다." },
  ],
  contact: {
    // 이메일은 본인 확인 뒤 채운다. 비어 있으면 화면에 나오지 않는다.
    email: "",
    github: "https://github.com/delightPIP",
  },
};
