// 결정 기록 한 건을 같은 모양으로 보여 준다. 케이스 페이지와 첫 화면이 함께 쓴다.
export default function DecisionList({ items }) {
  return (
    <ol className="records">
      {items.map((d) => (
        <li className="record" key={d.title}>
          <div className="record-head">
            <span className="record-date">{d.date}</span>
            <span className={d.who === "me" ? "tag" : "tag is-plain"}>{d.whoLabel}</span>
          </div>
          <h3 className="record-title">{d.title}</h3>
          <dl className="record-body">
            <div><dt>근거</dt><dd>{d.why}</dd></div>
            {d.rejected ? <div><dt>고르지 않은 안</dt><dd>{d.rejected}</dd></div> : null}
            {d.cost ? <div><dt>치른 값</dt><dd>{d.cost}</dd></div> : null}
          </dl>
        </li>
      ))}
    </ol>
  );
}
