"use client";

import { useProgress } from "./ProgressProvider";

export default function LessonActions({ progressKey }) {
  const { completed, toggleComplete } = useProgress();
  const done = !!completed[progressKey];

  return (
    <button
      className={done ? "btn btn-done" : "btn"}
      onClick={() => toggleComplete(progressKey)}
    >
      {done ? "✓ الدرس مكتمل (اضغط للإلغاء)" : "علّم الدرس كمكتمل"}
    </button>
  );
}
