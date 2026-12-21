// 결정 한 건의 근거 · 고르지 않은 안 · 남은 과제 · 정한 사람. 상세 창과 케이스 페이지가 함께 쓴다.
export default function RecordBody({ d }) {
  return (
    <dl className="record-body">
      <div><dt>근거</dt><dd>{d.why}</dd></div>
      {d.rejected ? <div><dt>고르지 않은 안</dt><dd>{d.rejected}</dd></div> : null}
      {d.cost ? <div><dt>남은 과제</dt><dd>{d.cost}</dd></div> : null}
      {d.whoLabel ? <div><dt>정한 사람</dt><dd>{d.whoLabel}</dd></div> : null}
    </dl>
  );
}
