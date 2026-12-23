import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";
import { site } from "@/content/site";
import RecordBody from "@/components/RecordBody";
import Sources from "@/components/Sources";
import MoleFinder from "@/components/MoleFinder";
import TodayDemo from "@/components/TodayDemo";

// 케이스마다 서비스의 모습을 직접 만져 보는 칸. 그림과 글꼴은 각 서비스 저장소의 것을 쓴다.
const demos = { grep: MoleFinder, doday: TodayDemo };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.filter((c) => c.status === "done").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCase(slug);
  return c ? { title: `${c.title} — ${c.summary} | ${site.name}`, description: c.cardResult } : {};
}

// 케이스는 모두 이 순서로 펼쳐 둔다. 위의 목차는 페이지 안 이동 링크다(내용을 숨기는 탭이 아니다).
const steps = [
  ["problem", "문제"],
  ["decisions", "내 역할과 판단"],
  ["process", "과정"],
  ["result", "결과"],
  ["learned", "배운 점"],
  ["links", "링크"],
];

function Section({ n, id, title, children }) {
  return (
    <section id={id} className="case-section" aria-labelledby={`${id}-h`}>
      <p className="case-step">{String(n).padStart(2, "0")} / 06</p>
      <h2 className="case-h2" id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const primaryLink = c.links[0];
  const next = cases.find((x) => x.status === "done" && x.slug !== c.slug);
  const Demo = demos[c.slug];

  return (
    <article>
      <header className="case-hero">
        {c.art ? <div className="billboard-art" style={{ backgroundImage: `url(${c.art.src})` }} role="img" aria-label={c.art.alt} /> : null}
        <div className="wrap-wide case-hero-inner">
          <Link href="/#projects" className="back">← 프로젝트 목록</Link>
          <div className="case-logo">
            {c.logo ? <img src={c.logo} alt="" width="56" height="56" /> : null}
            <h1 className="case-title">{c.title}</h1>
          </div>
          <ul className="facts" aria-label="프로젝트 정보">
            <li className="fact">{c.kind}</li>
            {(c.facts ?? []).map((f) => <li className="fact" key={f}>{f}</li>)}
          </ul>
          <p className="case-summary">{c.summary}</p>
          <p className="case-result">{c.cardResult}</p>
          <div className="button-row">
            <a className="button is-primary" href="#decisions">결정 기록 보기</a>
            {primaryLink ? (
              <a className="button ext" href={primaryLink.href} target="_blank" rel="noopener noreferrer">
                {primaryLink.label} 열기 <span className="sr-only">(새 창)</span>
              </a>
            ) : null}
          </div>
          <p className="case-meta small muted" style={{ marginTop: "var(--s2)" }}>{c.meta}</p>
        </div>
      </header>

      <nav className="tabs" aria-label="케이스 순서">
        <div className="wrap tabs-inner">
          {steps.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      {Demo ? <div className="wrap-wide"><Demo /></div> : null}

      <div className="wrap">
        <Section n={1} id="problem" title="문제">
          <p className="lead">{c.problem.lead}</p>
          <ul className="dots">{c.problem.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {c.problem.sources?.length ? (
            <div className="problem-sources">
              <h3 className="problem-sources-h">{c.problem.sourcesTitle ?? "참고한 연구"}</h3>
              <Sources items={c.problem.sources} />
            </div>
          ) : null}
        </Section>

        <Section n={2} id="decisions" title="내 역할과 판단">
          <p>{c.decisions.lead}</p>
          <ol className="episodes">
            {c.decisions.items.map((d, i) => (
              <li className="episode" key={d.title}>
                <span className="ep-num">기록 {String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="episode-head">
                    <span className="ep-date">{d.date}</span>
                    {d.area ? <span className="area">{d.area}</span> : null}
                  </p>
                  <h3 className="episode-title">{d.title}</h3>
                  <RecordBody d={d} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section n={3} id="process" title="과정">
          <div className="split">
            <div className="box is-accent">
              <h3>내가 결정한 것</h3>
              <ul className="dots">{c.process.me.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div className="box">
              <h3>AI가 한 것</h3>
              <ul className="dots">{c.process.ai.map((p) => <li key={p}>{p}</li>)}</ul>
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
              <div className="box">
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
                <a className="button ext" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <span className="sr-only">(새 창)</span>
                </a>
                {l.note ? <span className="small muted">{l.note}</span> : null}
              </li>
            ))}
          </ul>
        </Section>

        <div className="contact next-case">
          <h2>다음으로</h2>
          <p>다른 케이스도 이어서 볼 수 있습니다.</p>
          <div className="button-row">
            {next ? <Link className="button is-primary" href={`/projects/${next.slug}`}>{next.title} 케이스 보기</Link> : null}
            <Link className="button" href="/#contact">연락하기</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
