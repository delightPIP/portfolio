// 누가 정했는지 배지의 모양. 세 갈래로 나눈다.
// - 내 결정: 채운 배지
// - 내 결정 · 후보(형태)는 AI 제안: 테두리 배지 (whoLabel에 "AI"가 들어 있는 내 결정)
// - AI 제안 수용: 흐린 테두리 배지
// 색으로 좋고 나쁨을 표시하지 않는다. "AI 제안 수용"은 나쁜 것이 아니다.
export function whoClass(who, whoLabel = "") {
  if (who === "ai") return "who is-ai";
  if (whoLabel.includes("AI")) return "who is-mix";
  return "who is-me";
}
