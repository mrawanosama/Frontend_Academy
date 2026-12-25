import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container center-page">
      <h1>404</h1>
      <p>الصفحة دي مش موجودة.</p>
      <Link href="/" className="btn">الرجوع للرئيسية</Link>
    </div>
  );
}
