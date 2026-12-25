"use client";

import { useState } from "react";
import { highlight } from "./highlight";

export default function CodeBlock({ code, lang = "js", title }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div className="codeblock" dir="ltr">
      <div className="codeblock-bar">
        <span className="codeblock-lang">{title || lang.toUpperCase()}</span>
        <button onClick={copy} className="copy-btn">
          {copied ? "✓ اتنسخ" : "نسخ"}
        </button>
      </div>
      <pre>
        <code>{highlight(code, lang)}</code>
      </pre>
    </div>
  );
}
