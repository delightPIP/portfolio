import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";
import { site } from "@/content/site";
import DecisionList from "@/components/DecisionList";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.filter((c) => c.status === "done").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCase(slug);
  return c ? { title: `${c.title} — ${c.summary} · ${site.name}`, description: c.cardResult } : {};
}

const steps = [
  ["problem", "문제"],
  ["decisions", "내 역할 · 결정 기록"],
  ["process", "과정"],
  ["result", "결과"],
  ["learned", "배운 점"],
  ["links", "링크"],
];

function Section({ n, id, title, children }) {
  return (
    <section id={id} className="case-section">
      <p className="case-step">{n} / 6</p>
      <h2 className="case-h2">{title}</h2>
      {children}
    </section>
  );
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();

  return (
    <article className="wrap">
      <header className="case-head">
        <Link href="/#projects" className="back">← 프로젝트 목록</Link>
        <h1 className="case-title">{c.title}</h1>
        <p className="case-summary">{c.summary}</p>
        <p className="case-meta small muted">{c.kind} · {c.meta}</p>
        <nav className="steps" aria-label="케이스 순서">
          {steps.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <Section n={1} id="problem" title="문제">
        <p className="lead">{c.problem.lead}</p>
        <ul className="dots">{c.problem.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>

      <Section n={2} id="decisions" title="내 역할 · 결정 기록">
        <p>{c.decisions.lead}</p>
        <DecisionList items={c.decisions.items} />
      </Section>

      <Section n={3} id="process" title="과정">
        <div className="split">
          <div className="box is-soft">
            <h3>AI가 한 것</h3>
            <ul className="dots">{c.process.ai.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className="box is-accent">
            <h3>내가 결정한 것</h3>
            <ul className="dots">{c.process.me.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
        <p className="note">{c.process.note}</p>
      </Section>

      <Section n={4} id="result" title="결과">
        <ul className="numbers">
          {c.result.numbers.map((x) => (
            <li className="number" key={x.label}>
              <span className="number-value">{x.value}</span>
              <span className="small muted">{x.label}</span>
            </li>
          ))}
        </ul>
        <div className="change">
          <div className="split">
            <div className="box is-soft">
              <h3>{c.result.beforeAfter.beforeLabel}</h3>
              <p>{c.result.beforeAfter.before}</p>
            </div>
            <div className="box is-accent">
              <h3>{c.result.beforeAfter.afterLabel}</h3>
              <p>{c.result.beforeAfter.after}</p>
            </div>
          </div>
          <p className="change-why small muted">바꾼 근거: {c.result.beforeAfter.why}</p>
        </div>
        <h3 className="sub-h">하지 못한 것</h3>
        <ul className="dots">{c.result.notDone.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>

      <Section n={5} id="learned" title="배운 점">
        <ul className="dots">{c.learned.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>

      <Section n={6} id="links" title="링크">
        {c.linksNote ? <p className="muted">{c.linksNote}</p> : null}
        <ul className="links">
          {c.links.map((l) => (
            <li key={l.href}>
              <a className="button" href={l.href}>{l.label}</a>
              {l.note ? <span className="small muted">{l.note}</span> : null}
            </li>
          ))}
        </ul>
      </Section>
    </article>
  );
}
