"use client";

import { useState } from "react";
import Playground from "@/components/Playground";

const starterWeb = {
  html: `<h1>المحرر الحر</h1>
<button id="btn">اضغط</button>
<p id="out"></p>`,
  css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 20px; }
button { padding: 8px 16px; }`,
  js: `document.getElementById("btn").addEventListener("click", () => {
  document.getElementById("out").textContent = "اتضغط! 🎉";
  console.log("clicked");
});`,
};

const starterReact = {
  jsx: `function App() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>اتضغط {n} مرة</button>;
}`,
  css: `button { padding: 10px 18px; font-size: 16px; }`,
};

export default function PlaygroundPage() {
  const [mode, setMode] = useState("web");

  return (
    <div className="container">
      <h1>🧪 المحرر الحر</h1>
      <p className="lead">اكتب أي كود براحتك. اختار نوع المشروع:</p>
      <div className="mode-switch">
        <button className={mode === "web" ? "btn" : "btn btn-ghost"} onClick={() => setMode("web")}>
          HTML / CSS / JS
        </button>
        <button className={mode === "react" ? "btn" : "btn btn-ghost"} onClick={() => setMode("react")}>
          React
        </button>
      </div>
      <Playground
        key={mode}
        mode={mode}
        initial={mode === "web" ? starterWeb : starterReact}
        height={520}
        title="مشروع جديد"
      />
    </div>
  );
}
