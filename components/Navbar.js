import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { tracks } from "@/data";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand">
          <span className="brand-logo">{"</>"}</span>
         Frontend Academy
        </Link>
        <nav className="nav-links" aria-label="التنقل الرئيسي">
          {tracks.map((t) => (
            <Link key={t.slug} href={`/learn/${t.slug}`}>
              {t.title}
            </Link>
          ))}
          <Link href="/playground">المحرر الحر</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
