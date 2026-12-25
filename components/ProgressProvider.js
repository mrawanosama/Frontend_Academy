"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "fe-academy-progress-v1";
const ProgressContext = createContext(null);

// شكل البيانات المحفوظة:
// { completed: { "html/intro": true }, scores: { "html/intro": { score: 2, total: 3 } } }
export function ProgressProvider({ children }) {
  const [state, setState] = useState({ completed: {}, scores: {} });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const toggleComplete = useCallback((key, value) => {
    setState((s) => {
      const completed = { ...s.completed };
      const next = value ?? !completed[key];
      if (next) completed[key] = true;
      else delete completed[key];
      return { ...s, completed };
    });
  }, []);

  const saveScore = useCallback((key, score, total) => {
    setState((s) => {
      const old = s.scores[key];
      if (old && old.score >= score) return s; // نحفظ أفضل نتيجة فقط
      return { ...s, scores: { ...s.scores, [key]: { score, total } } };
    });
  }, []);

  const reset = useCallback(() => setState({ completed: {}, scores: {} }), []);

  return (
    <ProgressContext.Provider
      value={{ ...state, ready, toggleComplete, saveScore, reset }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress لازم يتستخدم داخل ProgressProvider");
  return ctx;
}
