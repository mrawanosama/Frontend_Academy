"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/*
  المحرر الحي (Playground)
  - mode="web"   : ملفات HTML + CSS + JS عادية
  - mode="react" : كود React (JSX) + CSS — بيشتغل بـ React و Babel من CDN (محتاج إنترنت)
*/

const REACT_CDN = "https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.development.js";
const REACT_DOM_CDN = "https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.development.js";
const BABEL_CDN = "https://cdn.jsdelivr.net/npm/@babel/standalone@7/babel.min.js";

// سكريبت بيحوّل console.log وأخطاء الصفحة لرسائل بتتبعت للصفحة الأم
const bridge = `
(function () {
  function fmt(a) {
    if (a instanceof Error) return a.name + ": " + a.message;
    if (typeof a === "object" && a !== null) {
      try { return JSON.stringify(a, null, 2); } catch (e) { return String(a); }
    }
    return String(a);
  }
  ["log", "info", "warn", "error"].forEach(function (type) {
    var orig = console[type];
    console[type] = function () {
      var args = Array.prototype.slice.call(arguments);
      parent.postMessage({ source: "playground", type: type, text: args.map(fmt).join(" ") }, "*");
      orig.apply(console, args);
    };
  });
  window.addEventListener("error", function (e) {
    parent.postMessage({ source: "playground", type: "error", text: e.message }, "*");
  });
  window.addEventListener("unhandledrejection", function (e) {
    parent.postMessage({ source: "playground", type: "error", text: "Promise: " + (e.reason && e.reason.message || e.reason) }, "*");
  });
})();
`;

function buildWebDoc({ html = "", css = "", js = "" }) {
  const style = `<style>${css}</style>`;
  const scripts = `<script>${bridge}<\/script><script>${js}<\/script>`;
  if (/<html[\s>]/i.test(html)) {
    let doc = html;
    doc = /<\/head>/i.test(doc)
      ? doc.replace(/<\/head>/i, () => style + "</head>")
      : style + doc;
    doc = /<\/body>/i.test(doc)
      ? doc.replace(/<\/body>/i, () => scripts + "</body>")
      : doc + scripts;
    return doc;
  }
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />${style}</head><body>${html}${scripts}</body></html>`;
}

function buildReactDoc({ jsx = "", css = "" }) {
  // نشيل import / export عشان الكود يشتغل في المتصفح مباشرة
  const code = jsx
    .replace(/^\s*import[^\n]*\n?/gm, "")
    .replace(/export default /g, "");
  const hooks =
    "const { useState, useEffect, useRef, useMemo, useCallback, useContext, createContext, useReducer, Fragment } = React;";
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><style>body{font-family:system-ui,Tahoma,sans-serif;padding:16px}${css}</style>
<script src="${REACT_CDN}"><\/script><script src="${REACT_DOM_CDN}"><\/script><script src="${BABEL_CDN}"><\/script></head>
<body><div id="root"></div><script>${bridge}<\/script>
<script type="text/babel" data-presets="react">
${hooks}
${code}
;ReactDOM.createRoot(document.getElementById("root")).render(<App />);
<\/script></body></html>`;
}

const TABS = {
  web: [
    { key: "html", label: "HTML" },
    { key: "css", label: "CSS" },
    { key: "js", label: "JavaScript" },
  ],
  react: [
    { key: "jsx", label: "App.jsx" },
    { key: "css", label: "CSS" },
  ],
};

export default function Playground({
  initial = {},
  mode = "web",
  height = 380,
  title = "جرّب بنفسك",
}) {
  const tabs = TABS[mode];
  const [files, setFiles] = useState(initial);
  const [active, setActive] = useState(initial.__active || tabs[0].key);
  const [srcDoc, setSrcDoc] = useState("");
  const [logs, setLogs] = useState([]);
  const iframeRef = useRef(null);

  const build = useCallback(
    (f) => (mode === "react" ? buildReactDoc(f) : buildWebDoc(f)),
    [mode]
  );

  // تحديث المعاينة تلقائياً بعد ما تبطل كتابة بنص ثانية تقريباً
  useEffect(() => {
    const t = setTimeout(() => {
      setLogs([]);
      setSrcDoc(build(files));
    }, 600);
    return () => clearTimeout(t);
  }, [files, build]);

  useEffect(() => {
    function onMessage(e) {
      if (e.data?.source !== "playground") return;
      if (e.source !== iframeRef.current?.contentWindow) return;
      setLogs((l) => [...l.slice(-199), { type: e.data.type, text: e.data.text }]);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const run = () => {
    setLogs([]);
    setSrcDoc(build(files));
  };
  const resetAll = () => {
    setFiles(initial);
  };

  function onKeyDown(e) {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const t = e.target;
    const s = t.selectionStart;
    const value = t.value.slice(0, s) + "  " + t.value.slice(t.selectionEnd);
    setFiles((f) => ({ ...f, [active]: value }));
    requestAnimationFrame(() => {
      t.selectionStart = t.selectionEnd = s + 2;
    });
  }

  const lineCount = useMemo(() => (files[active] || "").split("\n").length, [files, active]);

  return (
    <section className="playground">
      <div className="playground-head">
        <strong>🧪 {title}</strong>
        <div className="playground-actions">
          <button className="btn btn-sm" onClick={run}>▶ تشغيل</button>
          <button className="btn btn-sm btn-ghost" onClick={resetAll}>↺ إعادة</button>
        </div>
      </div>

      <div className="playground-body" style={{ "--pg-height": `${height}px` }}>
        <div className="pg-editor">
          <div className="pg-tabs" role="tablist">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={active === t.key}
                className={active === t.key ? "pg-tab active" : "pg-tab"}
                onClick={() => setActive(t.key)}
              >
                {t.label}
              </button>
            ))}
            <span className="pg-lines">{lineCount} سطر</span>
          </div>
          <textarea
            dir="ltr"
            spellCheck={false}
            value={files[active] || ""}
            onChange={(e) => setFiles((f) => ({ ...f, [active]: e.target.value }))}
            onKeyDown={onKeyDown}
            aria-label={`محرر ${active}`}
          />
        </div>

        <div className="pg-output">
          <div className="pg-label">المعاينة</div>
          <iframe
            ref={iframeRef}
            title="preview"
            sandbox="allow-scripts allow-modals allow-forms"
            srcDoc={srcDoc}
          />
          <div className="pg-console" dir="ltr">
            <div className="pg-console-head">
              <span>Console</span>
              {logs.length > 0 && (
                <button className="link-btn" onClick={() => setLogs([])}>مسح</button>
              )}
            </div>
            <div className="pg-console-body">
              {logs.length === 0 ? (
                <span className="muted">اكتب console.log(...) في JavaScript وهتشوف النتيجة هنا</span>
              ) : (
                logs.map((l, i) => (
                  <pre key={i} className={`log log-${l.type}`}>{l.text}</pre>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      {mode === "react" && (
        <p className="pg-note">
          💡 محرر React بيحمّل React من الإنترنت. اسم الكومبوننت الرئيسي لازم يكون <code>App</code>،
          والـ hooks (useState, useEffect…) متاحة جاهزة من غير import.
        </p>
      )}
    </section>
  );
}
