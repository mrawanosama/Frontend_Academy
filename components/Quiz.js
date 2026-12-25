"use client";

import { useState } from "react";
import { useProgress } from "./ProgressProvider";

export default function Quiz({ questions, progressKey }) {
  const { saveScore, scores } = useProgress();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const allAnswered = Object.keys(answers).length === questions.length;
  const best = scores[progressKey];

  function submit() {
    setSubmitted(true);
    saveScore(progressKey, score, questions.length);
  }
  function retry() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="quiz">
      <h2>📝 اختبر نفسك</h2>
      {best && (
        <p className="muted">
          أفضل نتيجة ليك: {best.score} / {best.total}
        </p>
      )}

      {questions.map((q, qi) => (
        <fieldset key={qi} className="quiz-q" disabled={submitted}>
          <legend>
            {qi + 1}. {q.q}
          </legend>
          {q.options.map((opt, oi) => {
            const chosen = answers[qi] === oi;
            let cls = "quiz-opt";
            if (submitted && oi === q.answer) cls += " correct";
            else if (submitted && chosen) cls += " wrong";
            else if (chosen) cls += " chosen";
            return (
              <label key={oi} className={cls}>
                <input
                  type="radio"
                  name={`q-${progressKey}-${qi}`}
                  checked={chosen}
                  onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                />
                <span dir="auto">{opt}</span>
              </label>
            );
          })}
          {submitted && q.explain && <p className="quiz-explain">💡 {q.explain}</p>}
        </fieldset>
      ))}

      {!submitted ? (
        <button className="btn" disabled={!allAnswered} onClick={submit}>
          تصحيح الإجابات
        </button>
      ) : (
        <div className="quiz-result">
          <strong>
            {score === questions.length ? "🎉 ممتاز! " : score >= questions.length / 2 ? "👏 كويس! " : "💪 حاول تاني! "}
            نتيجتك: {score} من {questions.length}
          </strong>
          <button className="btn btn-ghost" onClick={retry}>حاول مرة تانية</button>
        </div>
      )}
    </section>
  );
}
