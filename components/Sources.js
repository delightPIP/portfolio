// 외부 출처 목록. 결정 기록의 출처 칸과 케이스 문제 칸이 함께 쓴다.
// 항목: label(저자, 연도, 게재처), href, note(원문에서 확인한 내용 한 문장)
export default function Sources({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="sources">
      {items.map((s) => (
        <li key={s.href}>
          <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          {s.note ? <span className="source-note">{s.note}</span> : null}
        </li>
      ))}
    </ul>
  );
}
