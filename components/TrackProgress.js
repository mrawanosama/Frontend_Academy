"use client";

import { useProgress } from "./ProgressProvider";

// شريط تقدم لمسار واحد (أو لكل المسارات لو ما اتبعتش tracks)
export default function TrackProgress({ items }) {
  const { completed, ready } = useProgress();
  const total = items.length;
  const done = items.filter((k) => completed[k]).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="progress" aria-label={`التقدم ${pct}%`}>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: ready ? `${pct}%` : "0%" }} />
      </div>
      <span className="small muted">
        {ready ? `${done} / ${total}` : `0 / ${total}`}
      </span>
    </div>
  );
}
