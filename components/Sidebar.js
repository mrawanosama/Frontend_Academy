"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useProgress } from "./ProgressProvider";

export default function Sidebar({ track, lessons }) {
  const pathname = usePathname();
  const { completed } = useProgress();
  const [open, setOpen] = useState(false);

  const doneCount = lessons.filter((l) => completed[`${track.slug}/${l.slug}`]).length;

  return (
    <aside className="sidebar">
      <button className="sidebar-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? "إخفاء" : "عرض"} قائمة دروس {track.title}
      </button>
      <div className={open ? "sidebar-inner open" : "sidebar-inner"}>
        <Link href={`/learn/${track.slug}`} className="sidebar-title">
          <span>{track.icon}</span> {track.title}
        </Link>
        <p className="muted small">
          {doneCount} من {lessons.length} دروس مكتملة
        </p>
        <ol className="sidebar-list">
          {lessons.map((l) => {
            const href = `/learn/${track.slug}/${l.slug}`;
            const active = pathname === href;
            const done = completed[`${track.slug}/${l.slug}`];
            return (
              <li key={l.slug}>
                <Link
                  href={href}
                  className={active ? "side-link active" : "side-link"}
                  onClick={() => setOpen(false)}
                >
                  <span className={done ? "dot done" : "dot"}>{done ? "✓" : ""}</span>
                  {l.title}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}
