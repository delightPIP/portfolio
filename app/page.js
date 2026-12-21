import Link from "next/link";
import { site } from "@/content/site";
import { cases } from "@/content/cases";
import DecisionRow from "@/components/DecisionRow";

// 첫 화면: 빌보드(이름 · 직군 · 한 줄 소개 · 역량 3) → PO로서 한 일 → 프로젝트 줄 → 결정 기록 줄 → 소개 → 연락
const featured = cases.find((c) => c.slug === "grep");
// 빌보드 배경은 장식 그림이다. 글자가 적은 DoDay 다크 화면을 오른쪽에 깐다.
const billboardArt = cases.find((c) => c.slug === "doday").art.src;

function TitleCard({ item }) {
  const done = item.status === "done";
  const body = (
    <>
      <div className="title-art">
        {item.art ? <img src={item.art.src} alt="" loading="lazy" width="1920" height="1080" /> : null}
        {done ? (
          <span className="title-badge">
            {item.logo ? <img src={item.logo} alt="" width="32" height="32" loading="lazy" /> : null}
            <strong>{item.title}</strong>
          </span>
        ) : (
          <span className="teaser">
            <span className="teaser-label">{item.title}</span>
            <strong className="teaser-keyword">{item.keyword}</strong>
            <span className="teaser-soon">{item.teaser}</span>
          </span>
        )}
      </div>
      <div className="title-body">
        <p className="title-meta">
          <span className="kind">{item.kind}</span>
          <span>{item.meta}</span>
        </p>
        <p className="title-summary">{item.summary}</p>
        <p className="title-result">{item.cardResult}</p>
        {done ? <span className="title-more">케이스 보기 →</span> : null}
      </div>
    </>
  );
  if (done) {
    return <Link href={`/projects/${item.slug}`} className="title-card" aria-label={`${item.title} 케이스 보기 — ${item.summary}`}>{body}</Link>;
  }
  return <div className="title-card is-locked">{body}</div>;
}

export default function Home() {
  const done = cases.filter((c) => c.status === "done");
  return (
    <>
      <section className="billboard" aria-labelledby="who">
        <div className="billboard-art" style={{ backgroundImage: `url(${billboardArt})` }} aria-hidden="true" />
        <div className="wrap-wide billboard-inner">
          <p className="billboard-role">
            <span className="mark">{site.role}</span>
            <span>개발 5년 8개월 → PO</span>
          </p>
          <h1 className="billboard-name" id="who">{site.name}</h1>
          <p className="billboard-tagline">{site.tagline}</p>
          <p className="billboard-bg">{site.background}</p>
          <div className="button-row">
            <Link className="button is-primary" href={`/projects/${featured.slug}`}>대표 케이스 보기</Link>
            <a className="button" href="#contact">연락하기</a>
          </div>
          <h2 className="sr-only">대표 역량 3</h2>
          <ol className="strengths">
            {site.strengths.map((s, i) => (
              <li className="strength" key={s.title}>
                <span className="strength-no">역량 {String(i + 1).padStart(2, "0")}</span>
                <h3 className="strength-title">{s.title}</h3>
                <p className="strength-body">{s.body}</p>
                <span className="strength-source">근거: {s.source}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="roles" className="row wrap-wide" aria-labelledby="roles-title">
        <div className="row-head">
          <h2 className="row-title" id="roles-title">PO로서 한 일</h2>
          <span className="row-note">{site.rolesNote}</span>
        </div>
        <ul className="roles">
          {site.roles.map((r) => (
            <li className="role" key={r.name}>
              <h3 className="role-name">{r.name}</h3>
              <p className="role-did">{r.did}</p>
              <p className="role-figure">
                <strong>{r.figure}</strong>
                <span>{r.caption}</span>
              </p>
              <Link className="role-source" href={`/projects/${r.slug}`} aria-label={`${r.name} 근거 — ${r.source} 케이스 보기`}>{r.source} →</Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="row wrap-wide" aria-labelledby="projects-title">
        <div className="row-head">
          <h2 className="row-title" id="projects-title">프로젝트</h2>
          <span className="row-note">{site.concept}</span>
        </div>
        <ul className="track">
          {cases.map((c) => <li key={c.slug}><TitleCard item={c} /></li>)}
        </ul>
      </section>

      <div id="decisions">
        {done.map((c) => (
          <DecisionRow
            key={c.slug}
            id={`decisions-${c.slug}`}
            title={`${c.title}의 결정 기록`}
            href={`/projects/${c.slug}#decisions`}
            note={`방향을 바꾼 결정 ${c.decisions.items.length}건 중 3건 · 전부는 케이스에서`}
            items={(c.home ?? [0, 1, 2]).map((i) => ({ ...c.decisions.items[i], no: i + 1 }))}
          />
        ))}
      </div>

      <section id="about" className="row wrap-wide" aria-labelledby="about-title">
        <div className="row-head">
          <h2 className="row-title" id="about-title">소개</h2>
        </div>
        <div className="about">
          <div className="prose">
            {site.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="meta-list">
            {site.tools.map((t) => (
              <div key={t.label}>
                <dt>{t.label}</dt>
                <dd>{t.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap-wide">
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">연락</h2>
          <p>케이스에 적은 결정에 대해 무엇이든 물어봐 주세요.</p>
          <div className="button-row">
            {site.contact.email ? (
              <a className="button is-primary" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            ) : null}
            <a className={site.contact.email ? "button" : "button is-primary"} href={site.contact.github}>GitHub</a>
          </div>
        </section>
      </div>
    </>
  );
}
