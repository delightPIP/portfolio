"use client";

// 결정 기록 한 줄. 카드에는 번호 · 날짜 · 누가 정했는지 · 정한 것이 늘 보이고,
// 누르면 상세 창(dialog)에서 근거 · 고르지 않은 안 · 치른 값을 본다.
// 창은 브라우저 기본 <dialog>를 써서 Esc 닫기, 포커스 가두기, 닫은 뒤 카드로 포커스 복귀를 맡긴다.
import { useEffect, useRef, useState } from "react";
import { whoClass } from "./who";
import RecordBody from "./RecordBody";

export default function DecisionRow({ id, title, href, note, items, limit }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(null);
  const [all, setAll] = useState(!limit);
  const shown = all ? items : items.slice(0, limit);
  const headingId = `${id}-sheet-title`;

  const show = (i) => setOpen(i);
  // 내용이 그려진 뒤에 창을 연다. 그래야 첫 포커스가 닫기 버튼에 간다.
  useEffect(() => {
    const el = dialogRef.current;
    if (open !== null && el && !el.open) el.showModal();
  }, [open]);
  const close = () => dialogRef.current?.close();
  const d = open === null ? null : items[open];

  return (
    <section id={id} className="row wrap-wide" aria-labelledby={`${id}-title`}>
      <div className="row-head">
        <h2 className="row-title" id={`${id}-title`}>
          {href ? <a href={href}>{title} ›</a> : title}
        </h2>
        <span className="row-note">{note}</span>
      </div>
      <ol className="track">
        {shown.map((item, i) => (
          <li key={item.title}>
            <button type="button" className="ep" onClick={() => show(i)} aria-haspopup="dialog">
              <span className="ep-top">
                <span className="ep-num">기록 {String(item.no ?? i + 1).padStart(2, "0")}</span>
                <span className="ep-date">{item.date}</span>
              </span>
              <span className={whoClass(item.who, item.whoLabel)}>{item.whoLabel}</span>
              <span className="ep-title">{item.title}</span>
              <span className="ep-more">근거 보기 →</span>
            </button>
          </li>
        ))}
      </ol>
      {!all ? (
        <p style={{ marginTop: "var(--s2)" }}>
          <button type="button" className="button" onClick={() => setAll(true)}>{items.length - limit}건 더 보기</button>
        </p>
      ) : null}

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby={headingId}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {d ? (
          <>
            <div className="sheet-head">
              <button type="button" className="sheet-close" onClick={close} aria-label="닫기">×</button>
              <p className="sheet-kicker">
                <span className="ep-num">기록 {String(d.no ?? open + 1).padStart(2, "0")}</span>
                <span>{title}</span>
                <span>{d.date}</span>
                <span className={whoClass(d.who, d.whoLabel)}>{d.whoLabel}</span>
              </p>
              <h3 className="sheet-title" id={headingId}>{d.title}</h3>
            </div>
            <div className="sheet-body">
              <RecordBody d={d} />
              {href ? (
                <p style={{ marginTop: "var(--s3)" }}>
                  <a className="button is-primary" href={href}>케이스 전체 보기</a>
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
