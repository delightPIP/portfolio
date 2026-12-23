// 결정 한 건의 근거, 근거 종류, 출처, 고르지 않은 안, 남은 과제, 정한 사람. 상세 창과 케이스 페이지가 함께 쓴다.
// sources 는 결정할 때 원문 로그가 인용한 출처다. 결정 뒤에 찾은 자료는 sources 에 넣지 않는다. 본인이 요청한 것만 related(관련 연구)에 두고, 뒤에 찾았다고 note 에 적는다.
import Sources from "./Sources";

export default function RecordBody({ d }) {
  return (
    <dl className="record-body">
      <div><dt>근거</dt><dd>{d.why}</dd></div>
      {d.basis ? <div><dt>근거 종류</dt><dd>{d.basis}</dd></div> : null}
      {d.sources?.length ? <div><dt>출처</dt><dd><Sources items={d.sources} /></dd></div> : null}
      {d.related?.length ? <div><dt>관련 연구</dt><dd><Sources items={d.related} /></dd></div> : null}
      {d.rejected ? <div><dt>고르지 않은 안</dt><dd>{d.rejected}</dd></div> : null}
      {d.cost ? <div><dt>남은 과제</dt><dd>{d.cost}</dd></div> : null}
      {d.whoLabel ? <div><dt>정한 사람</dt><dd>{d.whoLabel}</dd></div> : null}
    </dl>
  );
}
