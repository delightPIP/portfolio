"use client";

// DoDay 케이스의 체험 칸. 앱의 "오늘" 화면을 종이 한 장으로 옮겼다.
// 왼쪽은 PLAN, 시간, ACTION 세 칸이고 오른쪽은 앱의 "이 날 적은 것" 목록이다.
// 동작은 DoDay 설계 문서(docs/06-design/01-today-screen.md)를 따른다.
//   루틴이 PLAN을 채운다. 빈 ACTION 칸의 [계획대로]를 누르면 한 번에 기록된다.
//   [+]나 적힌 블록을 누르면 그 자리에서 바로 고친다. 계획에 없던 일은 "계획 외"로 표시한다.
//   다른 루틴을 적용하면 PLAN만 바뀌고 ACTION은 그대로 남는다(평일에 쉬는 날 쓰는 기능).
// 글꼴(Gaegu), 색(낮의 종이), 흔들리는 테두리(SVG 필터 값)는 DoDay 디자인 토큰 그대로다.
// 적힌 일과는 예시다. 실제 사용자 기록이 아니다.
import { useRef, useState } from "react";
import s from "./TodayDemo.module.css";

const hours = [8, 9, 10, 11, 12];
// 첫 줄(아침 준비)은 두 루틴이 같다. 처음부터 적혀 있는 기록이 어느 루틴에서도 말이 되게 하려는 것이다.
const routines = {
  weekday: { label: "평일", plan: ["아침 준비", "출근", "오전 업무", "회의", "점심"] },
  rest: { label: "쉬는 날", plan: ["아침 준비", "청소", "산책", "장보기", "점심"] },
};
const first = [{ title: "아침 준비" }, null, null, null, null];
const pad = (n) => String(n).padStart(2, "0");

function Check() {
  return (
    <svg className={s.check} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path className={s.ring} d="M12 3.2c5.1-.3 8.9 3.6 8.8 8.7-.1 5-3.9 8.9-8.9 8.8-5-.1-8.8-3.9-8.7-8.9.1-4.8 3.9-8.4 8.8-8.6z" />
      <path className={s.tick} d="M7.6 12.4l3.1 3.2 5.9-6.6" />
    </svg>
  );
}

export default function TodayDemo() {
  const [routine, setRoutine] = useState("weekday");
  const [actions, setActions] = useState(first);
  const [editing, setEditing] = useState(null); // 고치는 중인 줄 번호
  const [draft, setDraft] = useState("");
  const [undo, setUndo] = useState(null); // 되돌릴 직전 상태
  const [said, setSaid] = useState("빈 칸을 눌러 기록해 보세요.");
  const inputRef = useRef(null);
  const plan = routines[routine].plan;

  const put = (i, value, message) => {
    setUndo(actions);
    setActions(actions.map((a, k) => (k === i ? value : a)));
    setSaid(message);
  };
  const asPlanned = (i) => put(i, { title: plan[i] }, "기록함");
  const open = (i) => {
    setEditing(i);
    setDraft(actions[i]?.title ?? "");
    setTimeout(() => inputRef.current?.focus(), 0);
  };
  const save = (i) => {
    const title = draft.trim();
    setEditing(null);
    if (!title || actions[i]?.title === title) return;
    put(i, { title }, actions[i] ? "고침" : "기록함");
  };
  const erase = (i) => { setEditing(null); put(i, null, "지움"); };
  const back = () => { setActions(undo); setUndo(null); setSaid("되돌림"); };
  const swap = (key) => {
    if (key === routine) return;
    setRoutine(key);
    setEditing(null);
    setUndo(null);
    setSaid(`${routines[key].label} 루틴을 적용했어요. 적어 둔 기록은 그대로예요.`);
  };

  const written = hours.map((h, i) => ({ h, a: actions[i], planned: actions[i]?.title === plan[i] })).filter((x) => x.a);

  return (
    <section className={s.stage} aria-labelledby="today-h">
      {/* 흔들리는 테두리. 값은 DoDay 디자인 무드 문서의 #rough 필터와 같다. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="doday-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.4" />
        </filter>
      </svg>

      <header className={s.top}>
        <div>
          <h2 className={s.h} id="today-h">오늘</h2>
          <p className={s.lede}>DoDay의 오늘 화면이에요. 직접 적어 보세요.</p>
        </div>
        <div className={s.pick}>
          <span className={s.pickLabel} id="routine-label">오늘의 루틴</span>
          <div className={s.tabs} role="group" aria-labelledby="routine-label">
            {Object.entries(routines).map(([key, r]) => (
              <button key={key} type="button" className={s.tab} aria-pressed={routine === key} onClick={() => swap(key)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className={s.spread}>
        <div className={s.sheet}>
          <div className={s.cols} aria-hidden="true">
            <span>PLAN</span><span>시간</span><span>ACTION</span>
          </div>
          <ol className={s.rows}>
            {hours.map((h, i) => {
              const a = actions[i];
              const planned = a?.title === plan[i];
              return (
                <li className={s.row} key={h}>
                  <div className={`${s.block} ${s.plan}`} key={routine}>
                    <span className="sr-only">{h}시 계획: </span>{plan[i]}
                  </div>
                  <span className={s.hour} aria-hidden="true">{pad(h)}</span>

                  {editing === i ? (
                    <form className={`${s.block} ${s.edit}`} onSubmit={(e) => { e.preventDefault(); save(i); }}>
                      <input
                        ref={inputRef}
                        className={s.input}
                        value={draft}
                        maxLength={12}
                        placeholder="한 일"
                        aria-label={`${h}시에 한 일`}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Escape") setEditing(null); }}
                      />
                      <span className={s.editBtns}>
                        <button type="submit" className={s.small}>저장</button>
                        {a ? <button type="button" className={s.small} onClick={() => erase(i)}>지우기</button> : null}
                      </span>
                    </form>
                  ) : a ? (
                    <button type="button" className={`${s.block} ${s.action}`} onClick={() => open(i)} aria-label={`${h}시 기록 ${a.title}, 눌러서 고치기`}>
                      <span className={s.title}>{planned ? <Check /> : null}{a.title}</span>
                      {planned ? null : <span className={s.off}>계획 외</span>}
                    </button>
                  ) : (
                    <div className={`${s.block} ${s.empty}`}>
                      <button type="button" className={s.fill} onClick={() => asPlanned(i)}>계획대로</button>
                      <button type="button" className={s.plus} onClick={() => open(i)} aria-label={`${h}시에 다른 일 적기`}>+</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <p className={s.status} aria-live="polite">
            <span>{said}</span>
            {undo ? <button type="button" className={s.undo} onClick={back}>실행 취소</button> : null}
          </p>
        </div>

        <aside className={s.side} aria-labelledby="written-h">
          <h3 className={s.sideH} id="written-h">이 날 적은 것</h3>
          {written.length ? (
            <ul className={s.list}>
              {written.map(({ h, a, planned }) => (
                <li key={h}>
                  <span className={s.range}>{pad(h)}:00~{pad(h + 1)}:00</span>
                  <span className={s.what}>{a.title}</span>
                  {planned ? null : <span className={s.sideOff}>계획 외</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.none}>아직 적은 것이 없어요.</p>
          )}
          <p className={s.count}>{hours.length}칸 중 {written.length}칸을 적었어요.</p>
        </aside>
      </div>

      <p className={s.note}>앱의 글꼴, 종이 색, 손으로 그은 선을 그대로 썼습니다. 적힌 일과는 예시입니다.</p>
    </section>
  );
}
