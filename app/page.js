import Link from "next/link";
import { site } from "@/content/site";
import { cases } from "@/content/cases";

const statusLabel = { done: "케이스 보기", writing: "케이스 작성 중", locked: "준비 중" };

function ProjectCard({ item }) {
  const inner = (
    <>
      <span className={item.status === "done" ? "tag" : "tag is-plain"}>{item.kind}</span>
      <div>
        <h3 className="card-title">{item.title}</h3>
        <p className="muted">{item.summary}</p>
        <p className="small muted">{item.meta}</p>
      </div>
      <p className="card-result">{item.cardResult}</p>
      <span className={item.status === "done" ? "card-more" : "small muted"}>
        {statusLabel[item.status]}{item.status === "done" ? " →" : ""}
      </span>
    </>
  );
  if (item.status === "done") {
    return <Link href={`/projects/${item.slug}`} className="card">{inner}</Link>;
  }
  return <div className="card is-quiet">{inner}</div>;
}

export default function Home() {
  return (
    <>
      <section className="wrap-wide hero">
        <p className="hero-role"><strong>{site.name}</strong> · {site.role}</p>
        <h1 className="hero-tagline">{site.tagline}</h1>
        <p className="hero-bg muted">{site.background}</p>
        <ul className="strengths">
          {site.strengths.map((s) => (
            <li key={s.title}>
              <h2 className="strength-title">{s.title}</h2>
              <p>{s.body}</p>
              <span className="strength-source small muted">근거: {s.source}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="wrap-wide section">
        <h2 className="section-title">프로젝트</h2>
        <ul className="cards">
          {cases.map((c) => (
            <li key={c.slug}><ProjectCard item={c} /></li>
          ))}
        </ul>
      </section>

      <section id="about" className="wrap section">
        <h2 className="section-title">소개</h2>
        <div className="prose">
          {site.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="tools">
          {site.tools.map((t) => (
            <div className="tools-row" key={t.label}>
              <dt>{t.label}</dt>
              <dd>{t.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="wrap section">
        <h2 className="section-title">연락</h2>
        <ul className="contact-list">
          {site.contact.email ? (
            <li><a className="button" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
          ) : null}
          <li><a className="button" href={site.contact.github}>GitHub</a></li>
        </ul>
      </section>
    </>
  );
}
