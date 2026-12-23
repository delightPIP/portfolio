"use client";

// grep 케이스의 체험 칸. 땅을 옆에서 자른 장면이고, 두 단계로 이어진다.
//   1) 저장: "나중에 검토할 자료" 파일을 두더지에게 끌어다 놓으면 두더지가 받아 땅에 묻는다.
//   2) 찾기: 저장한 때를 누르면 두더지가 그 자리를 파서 자료를 가져온다. 자료를 누르면 내용이 보인다.
// 그림은 grep 저장소의 두더지(docs/planning/slack-emoji)를 그대로 쓴다. 새로 그린 두더지는 없다.
// 문구 "놓으면 저장", "저장 중…", "✓ 저장됨  1건"과 받는 형식은 grep의 두더지 카드 문구(MoleCopy)와 같다.
// grep 정책 DSK-001 규칙 10 "두더지는 말하지 않는다"를 따라 글은 로그 카드에만 쓴다.
// 카드에 나오는 자료는 예시다. 실제 사용자 자료가 아니다.
import { useEffect, useRef, useState } from "react";
import s from "./MoleFinder.module.css";

const dropped = { kind: "PDF", name: "나중에 검토할 자료", when: "오늘, 방금", how: "두더지에게 끌어다 놓음" };
const spots = [
  { key: "month", label: "한 달 전", items: [
    { kind: "PDF", name: "참고하려던 보고서", when: "한 달 전" },
    { kind: "북마크", name: "디자인 참고 글", when: "한 달 전" },
  ] },
  { key: "week", label: "지난주", items: [
    { kind: "유튜브", name: "나중에 볼 영상", when: "지난주" },
    { kind: "스레드", name: "저장해 둔 글", when: "지난주" },
    { kind: "캡처", name: "화면 캡처 1장", when: "지난주" },
  ] },
  { key: "today", label: "오늘", items: [dropped] },
];
// 자리(가로 %). 왼쪽이 오래된 쪽이다.
const at = [16, 50, 84];
const TODAY = 2;

export default function MoleFinder() {
  const [stage, setStage] = useState("save"); // save: 저장 단계, find: 찾기 단계
  // 저장 단계: null 기다림, near 두더지 위, saving 받는 중, saved 받음, burying 묻는 중
  const [step, setStep] = useState(null);
  const [drag, setDrag] = useState(null); // 끌고 있는 동안의 이동량 {x, y}
  const [pos, setPos] = useState(TODAY);
  // 찾기 단계: idle 기다림, dig 땅속 이동, found 자료를 안고 올라옴, give 자료를 건넴
  const [phase, setPhase] = useState("idle");
  const [shown, setShown] = useState(null);
  const [picked, setPicked] = useState(null);
  const timers = useRef([]);
  const still = useRef(false);
  const moleRef = useRef(null);
  const fileRef = useRef(null);
  const start = useRef(null);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  // ── 1) 저장 ──
  const overMole = () => {
    const m = moleRef.current?.getBoundingClientRect();
    const f = fileRef.current?.getBoundingClientRect();
    if (!m || !f) return false;
    const dx = f.left + f.width / 2 - (m.left + m.width / 2);
    const dy = f.top + f.height / 2 - (m.top + m.height / 2);
    return Math.hypot(dx, dy) < 96;
  };
  const down = (e) => {
    if (step === "saving" || step === "saved" || step === "burying") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const move = (e) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
    setStep(overMole() ? "near" : null);
  };
  const up = () => {
    if (!start.current) return;
    start.current = null;
    if (overMole()) give();
    else { setDrag(null); setStep(null); }
  };
  const give = () => {
    clear();
    if (still.current) { setDrag(null); setStep(null); setStage("find"); return; }
    setStep("saving");
    later(() => setStep("saved"), 800);
    later(() => setStep("burying"), 2000);
    later(() => { setDrag(null); setStep(null); setStage("find"); }, 2700);
  };
  const restart = () => {
    clear();
    setStage("save"); setStep(null); setDrag(null);
    setPos(TODAY); setPhase("idle"); setShown(null); setPicked(null);
  };

  // ── 2) 찾기 ──
  const go = (i) => {
    clear();
    setShown(null);
    setPicked(null);
    if (still.current) { setPos(i); setPhase("give"); setShown(i); return; }
    setPhase("dig");
    later(() => setPos(i), 250);
    const travel = i === pos ? 500 : 1150;
    later(() => setPhase("found"), travel);
    later(() => { setPhase("give"); setShown(i); }, travel + 650);
  };

  const saving = stage === "save";
  const img = saving
    ? ({ near: "wow.png", saving: "doc.png", saved: "yay.png", burying: "hide.png" }[step] ?? "blink.gif")
    : { idle: "blink.gif", dig: "hide.png", found: "doc.png", give: "here.png" }[phase];
  const found = shown === null ? null : spots[shown];
  const item = found && picked !== null ? found.items[picked] : null;
  const taken = step === "saving" || step === "saved" || step === "burying";

  return (
    <section className={s.stage} aria-labelledby="mole-h">
      <div className={s.intro}>
        <h2 className={s.h} id="mole-h">{saving ? "두더지에게 자료를 주세요" : "언제 저장했나요?"}</h2>
        <p className={s.lede}>
          {saving ? "파일을 두더지에게 끌어다 놓으면 저장됩니다." : "저장한 때를 고르면 두더지가 그 자리를 파서 자료를 가져옵니다."}
        </p>
      </div>

      <div className={s.spread}>
        <div className={`${s.scene} ${saving ? s.saving : ""}`}>
          <div className={s.sky}>
            {saving ? (
              <>
                <div
                  ref={fileRef}
                  className={`${s.file} ${drag ? s.held : ""} ${taken ? s.taken : ""}`}
                  style={drag && !taken ? { transform: `translate(${drag.x}px, ${drag.y}px) rotate(-3deg)` } : undefined}
                  onPointerDown={down}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={up}
                >
                  <span className={s.page} aria-hidden="true"><i /><i /><i /><b>PDF</b></span>
                  <span className={s.fileName}>나중에 검토할 자료</span>
                </div>
                <span className={`${s.hint} ${drag || taken ? s.gone : ""}`} aria-hidden="true">두더지에게 끌어다 놓기</span>
              </>
            ) : null}
            <img
              ref={moleRef}
              className={`${s.mole} ${phase === "dig" || step === "burying" ? s.digging : ""} ${step === "near" ? s.ready : ""} ${step === "saved" ? s.happy : ""}`}
              src={`/art/mole/${img}`}
              alt=""
              width="128"
              height="128"
              style={{ left: `${at[pos]}%` }}
            />
          </div>
          <div className={s.soil}>
            {spots.map((sp, i) => (
              <div
                key={sp.key}
                className={`${s.cache} ${shown === i ? s.lifted : ""} ${i === TODAY && saving ? s.unborn : ""}`}
                style={{ left: `${at[i]}%` }}
                aria-hidden="true"
              >
                {sp.items.map((it) => <span key={it.name} className={s.doc} />)}
              </div>
            ))}
          </div>
          <div className={s.axis}>
            {spots.map((sp, i) => (
              <button
                key={sp.key}
                type="button"
                className={s.when}
                style={{ left: `${at[i]}%` }}
                disabled={saving}
                aria-pressed={!saving && pos === i && phase !== "idle"}
                onClick={() => go(i)}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        <div className={s.card} aria-live="polite">
          <p className={s.cardName}>로그 카드</p>

          {saving ? (
            step === "saving" ? <p className={s.wait}>저장 중…</p>
            : step === "saved" || step === "burying" ? <p className={s.ok}>✓ 저장됨  1건</p>
            : (
              <>
                <p className={step === "near" ? s.ok : s.wait}>{step === "near" ? "놓으면 저장" : "아직 저장한 자료가 없어요."}</p>
                <p className={s.formats}>링크, 글, 이미지, PDF, md, docx를 받습니다.</p>
                <button type="button" className={s.alt} onClick={give}>끌지 않고 두더지에게 주기</button>
              </>
            )
          ) : found ? (
            <>
              <p className={s.ok}>✓ 찾음  {found.label}에 저장한 자료 {found.items.length}건</p>
              <ol className={s.items}>
                {found.items.map((it, k) => (
                  <li key={it.name} style={{ animationDelay: `${k * 90}ms` }}>
                    <button type="button" className={s.item} aria-expanded={picked === k} onClick={() => setPicked(picked === k ? null : k)}>
                      <span className={s.kind}>{it.kind}</span>
                      <span className={s.name}>{it.name}</span>
                    </button>
                    {picked === k ? (
                      <dl className={s.detail}>
                        <div><dt>종류</dt><dd>{item.kind}</dd></div>
                        <div><dt>저장한 때</dt><dd>{item.when}</dd></div>
                        {item.how ? <div><dt>넣은 방법</dt><dd>{item.how}</dd></div> : null}
                      </dl>
                    ) : null}
                  </li>
                ))}
              </ol>
              <p className={s.next}>{item ? "고른 자료를 AI 도구에 전달합니다" : "자료를 누르면 내용이 보입니다"}</p>
            </>
          ) : (
            <>
              <p className={phase === "idle" ? s.ok : s.wait}>{phase === "idle" ? "✓ 저장됨  1건" : "파는 중…"}</p>
              {phase === "idle" ? <p className={s.formats}>이제 아래에서 저장한 때를 골라 찾아 보세요.</p> : null}
            </>
          )}
        </div>
      </div>

      <p className={s.note}>
        grep의 두더지입니다. 데스크톱 앱에서는 화면 구석에 머물고, 말하는 대신 로그 카드로 알립니다. 위 자료는 예시입니다.
        {saving ? null : <> <button type="button" className={s.again} onClick={restart}>처음부터 다시</button></>}
      </p>
    </section>
  );
}
