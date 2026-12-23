import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.tagline,
};

export const viewport = {
  themeColor: "#131417",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip" href="#main">본문으로 건너뛰기</a>
        <header className="top">
          <div className="wrap-wide top-inner">
            <Link href="/" className="top-name"><span className="top-slogan">{site.slogan}</span>{site.name}</Link>
            <nav className="top-nav" aria-label="주요 메뉴">
              <Link href="/#about" className="opt">소개</Link>
              <Link href="/#career">경력</Link>
              <Link href="/#projects">프로젝트</Link>
              <Link href="/#roles" className="opt">역할</Link>
              <Link href="/#decisions">결정 기록</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap-wide small muted">
            <span>© 2026 {site.name}</span>
            <a href={site.contact.github}>GitHub</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
