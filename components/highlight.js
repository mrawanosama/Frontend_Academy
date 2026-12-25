// مُلوِّن أكواد بسيط (بدون مكتبات خارجية). تقدر تطوّره أو تستبدله بـ Prism / Shiki.
import { createElement } from "react";

const JS_KEYWORDS =
  "const|let|var|function|return|if|else|for|while|do|break|continue|switch|case|default|new|class|extends|import|export|from|async|await|try|catch|finally|throw|typeof|instanceof|in|of|true|false|null|undefined|this|super|static";

const TOKEN_TYPES = ["comment", "string", "tag", "prop", "keyword", "number", "fn"];

function buildRegex(lang) {
  const parts = [
    String.raw`(\/\*[\s\S]*?\*\/|\/\/[^\n]*|<!--[\s\S]*?-->)`, // comment
    String.raw`("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|` + "`(?:\\\\.|[^`\\\\])*`)", // string
  ];
  // tag
  parts.push(
    lang === "html" || lang === "jsx"
      ? String.raw`(<\/?[A-Za-z][\w.-]*|\/?>)`
      : "($^)"
  );
  // prop (خاصية CSS)
  parts.push(lang === "css" ? String.raw`([a-z-]+(?=\s*:))` : "($^)");
  // keyword
  parts.push(
    lang === "js" || lang === "jsx" || lang === "bash"
      ? String.raw`\b(${JS_KEYWORDS})\b`
      : "($^)"
  );
  // number
  parts.push(String.raw`(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|fr)?\b)`);
  // function call
  parts.push(lang === "js" || lang === "jsx" ? String.raw`(\b[A-Za-z_$][\w$]*(?=\())` : "($^)");
  return new RegExp(parts.join("|"), "g");
}

export function highlight(code, lang = "js") {
  const re = buildRegex(lang);
  const out = [];
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(code)) !== null) {
    if (m[0] === "") {
      re.lastIndex++;
      continue;
    }
    if (m.index > last) out.push(code.slice(last, m.index));
    const idx = m.slice(1).findIndex((g) => g !== undefined);
    out.push(
      createElement("span", { key: i++, className: `tok-${TOKEN_TYPES[idx]}` }, m[0])
    );
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
