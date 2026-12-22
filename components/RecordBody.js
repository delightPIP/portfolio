// 결정 한 건의 근거, 근거 종류, 출처, 고르지 않은 안, 남은 과제, 정한 사람. 상세 창과 케이스 페이지가 함께 쓴다.
// sources 는 결정할 때 원문 로그가 인용한 출처, support 는 결정 뒤에 찾아 원문과 대조한 자료다. 둘을 섞지 않는다.
import Sources from "./Sources";

export default function RecordBody({ d }) {
  return (
    <dl className="record-body">
      <div><dt>근거</dt><dd>{d.why}</dd></div>
      {d.basis ? <div><dt>근거 종류</dt><dd>{d.basis}</dd></div> : null}
      {d.sources?.length ? <div><dt>출처</dt><dd><Sources items={d.sources} /></dd></div> : null}
      {d.support?.length ? <div><dt>뒷받침 자료</dt><dd><Sources items={d.support} /></dd></div> : null}
      {d.rejected ? <div><dt>고르지 않은 안</dt><dd>{d.rejected}</dd></div> : null}
      {d.cost ? <div><dt>남은 과제</dt><dd>{d.cost}</dd></div> : null}
      {d.whoLabel ? <div><dt>정한 사람</dt><dd>{d.whoLabel}</dd></div> : null}
    </dl>
  );
}
