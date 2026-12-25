"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-theme") || "dark");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("fe-theme", next);
    } catch {}
  }

  return (
    <button
      className="icon-btn"
      onClick={toggle}
      aria-label="تبديل الوضع الليلي/النهاري"
      title="تبديل الوضع الليلي/النهاري"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
