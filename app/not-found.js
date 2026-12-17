import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="section-title">찾는 페이지가 없습니다</h1>
      <p>주소가 바뀌었거나 아직 쓰지 않은 케이스입니다.</p>
      <p style={{ marginTop: "var(--s3)" }}><Link className="button" href="/">첫 화면으로</Link></p>
    </section>
  );
}
