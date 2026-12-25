import CodeBlock from "./CodeBlock";

// بيحوّل `نص` بين backticks إلى <code>
export function Inline({ text }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("`") && p.endsWith("`") && p.length > 2)
      return <code key={i} className="inline-code">{p.slice(1, -1)}</code>;
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4)
      return <strong key={i}>{p.slice(2, -2)}</strong>;
    return <span key={i}>{p}</span>;
  });
}

// أنواع البلوكات: h (عنوان) | p (فقرة) | code | list | tip | warn
export default function LessonContent({ blocks }) {
  return (
    <div className="lesson-content">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h":
            return <h2 key={i}><Inline text={b.text} /></h2>;
          case "p":
            return <p key={i}><Inline text={b.text} /></p>;
          case "code":
            return <CodeBlock key={i} code={b.code} lang={b.lang} title={b.title} />;
          case "list":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}><Inline text={it} /></li>
                ))}
              </ul>
            );
          case "tip":
            return <div key={i} className="callout tip">💡 <Inline text={b.text} /></div>;
          case "warn":
            return <div key={i} className="callout warn">⚠️ <Inline text={b.text} /></div>;
          default:
            return null;
        }
      })}
    </div>
  );
}
