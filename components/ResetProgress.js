"use client";

import { useProgress } from "./ProgressProvider";

export default function ResetProgress() {
  const { reset } = useProgress();
  return (
    <button
      className="link-btn"
      onClick={() => {
        if (confirm("متأكد إنك عايز تمسح كل تقدمك؟")) reset();
      }}
    >
      مسح التقدم
    </button>
  );
}
