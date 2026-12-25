// ============================================================
// مسار React — الأمثلة في المحرر بتشتغل بـ React من CDN (الاسم الرئيسي App)
// ============================================================

export const react = {
  slug: "react",
  title: "React",
  icon: "⚛️",
  color: "#61dafb",
  description: "مكتبة بناء الواجهات: Components و JSX و Props و State و Hooks.",
  lessons: [
    {
      slug: "jsx-components",
      title: "JSX والـ Components",
      summary: "أول كومبوننت وفكرة تقسيم الواجهة لقطع.",
      minutes: 10,
      blocks: [
        { type: "p", text: "React بتبني الواجهة من قطع صغيرة قابلة لإعادة الاستخدام اسمها **Components**. الكومبوننت هو دالة بترجّع JSX — شكل شبه HTML جوه JavaScript." },
        {
          type: "code",
          lang: "jsx",
          code: `function Welcome() {
  const name = "أحمد";
  return (
    <div className="card">
      <h1>أهلاً {name}</h1>
      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Welcome />
      <Welcome />
    </>
  );
}`,
        },
        { type: "h", text: "قواعد JSX" },
        {
          type: "list",
          items: [
            "لازم ترجّع **عنصر واحد** كجذر — استخدم `<>...</>` (Fragment) لو مش عايز div زيادة.",
            "بنكتب `className` بدل `class`، و `htmlFor` بدل `for`.",
            "أي تعبير JavaScript بيتحط بين `{ }`.",
            "كل الوسوم لازم تتقفل: `<img />` و `<input />`.",
            "اسم الكومبوننت لازم يبدأ بحرف كبير.",
          ],
        },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `function Welcome({ name }) {
  return <h2 className="title">أهلاً يا {name} 👋</h2>;
}

function App() {
  return (
    <div>
      <Welcome name="أحمد" />
      <Welcome name="سارة" />
      <p>الوقت: {new Date().toLocaleTimeString("ar-EG")}</p>
    </div>
  );
}`,
          css: `.title { color: #2563eb; }`,
        },
      },
      task: "اعمل كومبوننت `Footer` جديد واعرضه تحت الـ Welcome.",
      quiz: [
        {
          q: "إيه الكومبوننت في React؟",
          options: ["دالة بترجّع JSX", "ملف CSS", "قاعدة بيانات", "وسم HTML جديد في المتصفح"],
          answer: 0,
        },
        {
          q: "إزاي بنكتب class في JSX؟",
          options: ["class", "className", "klass", "cssClass"],
          answer: 1,
        },
        {
          q: "اسم الكومبوننت لازم يبدأ بـ؟",
          options: ["حرف صغير", "حرف كبير", "رقم", "underscore"],
          answer: 1,
        },
      ],
    },

    {
      slug: "props",
      title: "الـ Props",
      summary: "تمرير البيانات من كومبوننت لابنه.",
      minutes: 9,
      blocks: [
        { type: "p", text: "الـ Props هي مدخلات الكومبوننت، زي attributes في HTML. بتتمرر من الأب للابن **في اتجاه واحد**، وللقراءة فقط (ما تعدّلهاش)." },
        {
          type: "code",
          lang: "jsx",
          code: `function Card({ title, price, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{price} جنيه</p>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <Card title="لابتوب" price={15000}>
      <button>أضف للسلة</button>
    </Card>
  );
}`,
        },
        { type: "tip", text: "`children` هي أي محتوى بتحطه بين وسمي الكومبوننت. وبتقدر تمرر دوال كـ props (`onClick={handle}`) عشان الابن يكلّم الأب." },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `function Card({ title, price, onBuy }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{price} جنيه</p>
      <button onClick={() => onBuy(title)}>اشتري</button>
    </div>
  );
}

function App() {
  const buy = (name) => alert("اشتريت " + name);
  return (
    <div className="grid">
      <Card title="لابتوب" price={15000} onBuy={buy} />
      <Card title="ماوس" price={300} onBuy={buy} />
    </div>
  );
}`,
          css: `.grid { display: flex; gap: 12px; }
.card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px 16px; }
button { background:#2563eb; color:#fff; border:0; padding:6px 12px; border-radius:6px; cursor:pointer; }`,
        },
      },
      task: "ضيف كارت تالت، وضيف prop اسمها `discount` واعرضها لو موجودة.",
      quiz: [
        {
          q: "الـ props بتتمرر في اتجاه؟",
          options: ["من الأب للابن", "من الابن للأب", "في الاتجاهين", "مفيش اتجاه"],
          answer: 0,
        },
        {
          q: "هل ينفع الكومبوننت يعدّل الـ props بتاعته؟",
          options: ["أيوه عادي", "لأ، للقراءة فقط", "بس الأرقام", "بس الدوال"],
          answer: 1,
        },
      ],
    },

    {
      slug: "state",
      title: "الـ State و useState",
      summary: "إزاي الواجهة بتتحدث لما البيانات تتغير.",
      minutes: 12,
      blocks: [
        { type: "p", text: "الـ State هي بيانات **بتتغير مع الوقت** وتخلّي React تعيد رسم الكومبوننت. بنستخدم الـ hook اسمه `useState`." },
        {
          type: "code",
          lang: "jsx",
          code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>العدد: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(c => c - 1)}>-1</button>
    </div>
  );
}`,
        },
        { type: "warn", text: "ما تعدّلش الـ state مباشرة (`count++`) — استخدم دايماً دالة الـ setter. وللمصفوفات والـ objects اعمل نسخة جديدة: `setItems([...items, newItem])`." },
        { type: "tip", text: "لما القيمة الجديدة بتعتمد على القديمة استخدم الصيغة `setCount(c => c + 1)`." },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `function App() {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <div className="box">
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>زوّد</button>
      <button onClick={() => setCount(0)}>صفّر</button>
      <hr />
      <button onClick={() => setLiked(!liked)}>
        {liked ? "❤️ معجب" : "🤍 إعجاب"}
      </button>
    </div>
  );
}`,
          css: `.box { text-align: center; }
button { margin: 4px; padding: 8px 14px; border: 0; border-radius: 6px; background: #2563eb; color: #fff; cursor: pointer; }
h2 { font-size: 48px; margin: 8px; }`,
        },
      },
      task: "ضيف زرار \"-1\" ومنع العدد من النزول تحت الصفر.",
      quiz: [
        {
          q: "إيه اللي بيحصل لما نغيّر الـ state بـ setter؟",
          options: ["React بتعيد رسم الكومبوننت", "مفيش حاجة", "الصفحة بتعمل refresh", "بيتحفظ في localStorage"],
          answer: 0,
        },
        {
          q: "إزاي نضيف عنصر لمصفوفة في state صح؟",
          options: ["items.push(x)", "setItems([...items, x])", "items = [...items, x]", "setItems(items.push(x))"],
          answer: 1,
        },
        {
          q: "useState بترجّع؟",
          options: ["القيمة بس", "مصفوفة: [القيمة, دالة التعديل]", "object", "Promise"],
          answer: 1,
        },
      ],
    },

    {
      slug: "lists-forms",
      title: "القوائم والشروط والفورم",
      summary: "map و key، العرض الشرطي، والـ controlled inputs.",
      minutes: 14,
      blocks: [
        { type: "h", text: "عرض قائمة" },
        {
          type: "code",
          lang: "jsx",
          code: `const todos = [
  { id: 1, text: "اذاكر React" },
  { id: 2, text: "اعمل مشروع" },
];

<ul>
  {todos.map(t => (
    <li key={t.id}>{t.text}</li>
  ))}
</ul>`,
        },
        { type: "warn", text: "الـ `key` لازم تكون **فريدة ومستقرة** (زي id). تجنب استخدام index لو القائمة بتتغير ترتيبها أو بتتحذف منها عناصر." },
        { type: "h", text: "العرض الشرطي" },
        {
          type: "code",
          lang: "jsx",
          code: `{isLoading && <Spinner />}
{error ? <p>خطأ!</p> : <Data />}
{items.length === 0 && <p>مفيش عناصر</p>}`,
        },
        { type: "h", text: "الـ Controlled Inputs" },
        { type: "p", text: "بنربط قيمة الحقل بالـ state، وكل تغيير بيحدّث الـ state. كده React هي مصدر الحقيقة الوحيد لقيمة الحقل." },
        {
          type: "code",
          lang: "jsx",
          code: `const [text, setText] = useState("");

<input value={text} onChange={e => setText(e.target.value)} />
<form onSubmit={e => { e.preventDefault(); add(text); }}>`,
        },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    { id: 1, text: "اتعلم React", done: false },
  ]);

  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  }
  const toggle = (id) =>
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTodos(todos.filter(t => t.id !== id));

  return (
    <div className="app">
      <h2>مهامي ({todos.filter(t => !t.done).length} متبقية)</h2>
      <form onSubmit={add}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="مهمة جديدة" />
        <button>إضافة</button>
      </form>
      {todos.length === 0 && <p>مفيش مهام 🎉</p>}
      <ul>
        {todos.map(t => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <span onClick={() => toggle(t.id)}>{t.text}</span>
            <button onClick={() => remove(t.id)}>🗑</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
          css: `.app { max-width: 340px; }
input { padding: 8px; }
button { padding: 8px 12px; border: 0; background: #2563eb; color: #fff; border-radius: 6px; cursor: pointer; margin-inline-start: 4px; }
ul { list-style: none; padding: 0; }
li { display: flex; justify-content: space-between; align-items: center; padding: 6px 0; }
li span { cursor: pointer; }
li.done span { text-decoration: line-through; opacity: .5; }`,
        },
      },
      task: "ضيف فلتر (الكل / المكتمل / المتبقي) بـ state جديدة.",
      quiz: [
        {
          q: "ليه بنحتاج key في القوائم؟",
          options: ["عشان React تتعرف على كل عنصر وتحدّثه بكفاءة", "للتنسيق", "للـ SEO", "اختيارية تماماً"],
          answer: 0,
        },
        {
          q: "إيه الـ controlled input؟",
          options: ["حقل قيمته مربوطة بـ state", "حقل متعطّل", "حقل مخفي", "حقل بدون onChange"],
          answer: 0,
        },
      ],
    },

    {
      slug: "effects-refs",
      title: "useEffect و useRef",
      summary: "التعامل مع العالم الخارجي: مؤقتات، API، والـ DOM.",
      minutes: 14,
      blocks: [
        { type: "p", text: "`useEffect` بتشغّل كود **بعد** ما الكومبوننت يتعرض: جلب بيانات، اشتراكات، مؤقتات. والـ array الأخير (dependencies) بيحدد امتى يتنفذ تاني." },
        {
          type: "code",
          lang: "jsx",
          code: `useEffect(() => {
  // يتنفذ بعد كل render
});

useEffect(() => {
  // مرة واحدة عند ظهور الكومبوننت
}, []);

useEffect(() => {
  // كل ما userId يتغير
  fetch("/api/users/" + userId).then(r => r.json()).then(setUser);
}, [userId]);

useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // cleanup عند الإزالة
}, []);`,
        },
        { type: "warn", text: "دايماً نضّف (cleanup) المؤقتات والاشتراكات، وحط كل متغير بتستخدمه جوه الـ effect في الـ dependencies." },
        { type: "h", text: "useRef" },
        { type: "p", text: "`useRef` بتحتفظ بقيمة بين الـ renders **من غير** ما تعيد الرسم لما تتغير. أشهر استخدام: الوصول لعنصر DOM." },
        {
          type: "code",
          lang: "jsx",
          code: `const inputRef = useRef(null);
<input ref={inputRef} />
<button onClick={() => inputRef.current.focus()}>ركّز</button>`,
        },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `function App() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => { inputRef.current.focus(); }, []);

  return (
    <div>
      <h2>⏱ {seconds} ثانية</h2>
      <button onClick={() => setRunning(r => !r)}>{running ? "إيقاف" : "تشغيل"}</button>
      <button onClick={() => setSeconds(0)}>تصفير</button>
      <p><input ref={inputRef} placeholder="اتعمله focus تلقائي" /></p>
    </div>
  );
}`,
          css: `button { margin: 4px; padding: 8px 14px; border: 0; border-radius: 6px; background: #2563eb; color: #fff; cursor: pointer; }
input { padding: 8px; }`,
        },
      },
      task: "اعرض رسالة \"خلصت!\" لما العداد يوصل 10 وأوقفه.",
      quiz: [
        {
          q: "الـ dependency array الفاضية [] معناها؟",
          options: ["الـ effect يتنفذ مرة واحدة عند الظهور", "بعد كل render", "مش هيتنفذ أبداً", "خطأ"],
          answer: 0,
        },
        {
          q: "وظيفة الـ return جوه useEffect؟",
          options: ["دالة تنظيف (cleanup)", "قيمة الكومبوننت", "إيقاف الـ render", "مفيش وظيفة"],
          answer: 0,
        },
        {
          q: "إيه الفرق بين useRef و useState؟",
          options: ["تغيير ref مش بيعيد الرسم", "ref أبطأ", "ref للنصوص بس", "مفيش فرق"],
          answer: 0,
        },
      ],
    },

    {
      slug: "custom-hooks-context",
      title: "Custom Hooks و Context",
      summary: "إعادة استخدام المنطق ومشاركة البيانات بدون prop drilling.",
      minutes: 12,
      blocks: [
        { type: "h", text: "Custom Hook" },
        { type: "p", text: "أي دالة اسمها يبدأ بـ `use` وتستخدم hooks جواها. بنستخدمها نشارك منطق بين كومبوننتات." },
        {
          type: "code",
          lang: "jsx",
          code: `function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch { return initial; }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const [name, setName] = useLocalStorage("name", "");`,
        },
        { type: "h", text: "Context" },
        { type: "p", text: "بيخلّي بيانات (زي الثيم أو المستخدم) متاحة لأي كومبوننت تحت الـ Provider من غير ما تمررها بالـ props في كل مستوى." },
        {
          type: "code",
          lang: "jsx",
          code: `const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Page />
    </ThemeContext.Provider>
  );
}

function Button() {
  const { theme, setTheme } = useContext(ThemeContext);
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme}</button>;
}`,
        },
      ],
      playground: {
        mode: "react",
        initial: {
          jsx: `const ThemeContext = createContext(null);

function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  return [on, () => setOn(o => !o)];
}

function ThemeButton() {
  const { dark, toggle } = useContext(ThemeContext);
  return <button onClick={toggle}>{dark ? "☀️ نهاري" : "🌙 ليلي"}</button>;
}

function Page() {
  const { dark } = useContext(ThemeContext);
  return (
    <div className={dark ? "page dark" : "page"}>
      <h2>صفحة بتتغير حسب الثيم</h2>
      <ThemeButton />
    </div>
  );
}

function App() {
  const [dark, toggle] = useToggle(false);
  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      <Page />
    </ThemeContext.Provider>
  );
}`,
          css: `.page { padding: 20px; border-radius: 12px; background: #f1f5f9; color: #0f172a; }
.page.dark { background: #0f172a; color: #f1f5f9; }
button { padding: 8px 14px; border: 0; border-radius: 6px; cursor: pointer; }`,
        },
      },
      task: "اعمل hook اسمه `useCounter` فيه increment و decrement واستخدمه.",
      quiz: [
        {
          q: "اسم الـ custom hook لازم يبدأ بـ؟",
          options: ["use", "hook", "my", "get"],
          answer: 0,
        },
        {
          q: "الـ Context بيحل مشكلة؟",
          options: ["prop drilling", "بطء الشبكة", "الـ CSS", "الـ SEO"],
          answer: 0,
        },
      ],
    },
  ],
};
