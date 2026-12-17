import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata = {
  title: `${site.name} · ${site.role}`,
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <header className="top">
          <div className="wrap-wide top-inner">
            <Link href="/" className="top-name">{site.name}</Link>
            <nav className="top-nav" aria-label="주요 메뉴">
              <Link href="/#projects">프로젝트</Link>
              <Link href="/#about">소개</Link>
              <Link href="/#decisions">결정 기록</Link>
              <Link href="/#contact">연락</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap-wide small muted">© 2026 {site.name}</div>
        </footer>
      </body>
    </html>
  );
}
