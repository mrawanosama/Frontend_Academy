// ============================================================
// مسار CSS
// ============================================================

export const css = {
  slug: "css",
  title: "CSS",
  icon: "🎨",
  color: "#2965f1",
  description: "التنسيق والتصميم: الألوان، الـ Box Model، Flexbox، Grid، والتصميم المتجاوب.",
  lessons: [
    {
      slug: "selectors-basics",
      title: "المحددات والألوان والخطوط",
      summary: "إزاي تختار العنصر وتنسّقه.",
      minutes: 10,
      blocks: [
        { type: "p", text: "CSS هي اللغة اللي بتتحكم في شكل الصفحة. القاعدة بتتكوّن من **محدد (selector)** و **خصائص (properties)** وقيمها." },
        {
          type: "code",
          lang: "css",
          code: `selector {
  property: value;
}

p {
  color: #334155;
  font-size: 18px;
}`,
        },
        { type: "h", text: "3 طرق لإضافة CSS" },
        {
          type: "code",
          lang: "html",
          code: `<!-- 1) ملف خارجي (الأفضل) -->
<link rel="stylesheet" href="style.css" />

<!-- 2) داخل الصفحة -->
<style> h1 { color: tomato; } </style>

<!-- 3) inline (تجنبه) -->
<h1 style="color: tomato">عنوان</h1>`,
        },
        { type: "h", text: "أهم المحددات" },
        {
          type: "code",
          lang: "css",
          code: `p { }                 /* كل الفقرات (وسم) */
.card { }             /* كل العناصر بـ class="card" */
#main { }             /* العنصر بـ id="main" */
nav a { }             /* أي a جوه nav */
ul > li { }           /* li ابن مباشر لـ ul */
a:hover { }           /* لما الماوس يعدي */
li:nth-child(2) { }   /* العنصر التاني */
input[type="text"] { }/* حسب الخاصية */`,
        },
        { type: "tip", text: "الأولوية (Specificity): inline > id > class > وسم. ولو التساوي، الأخير في الملف بيكسب. حاول تعتمد على الـ classes أغلب الوقت." },
        { type: "h", text: "الألوان والخطوط" },
        {
          type: "code",
          lang: "css",
          code: `.title {
  color: #0ea5e9;                /* hex */
  background: rgb(15 23 42);     /* rgb */
  border-color: hsl(200 90% 50%);/* hsl */
  font-family: "Cairo", Tahoma, sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.6;
  text-align: center;
}`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<h1 class="title">عنوان ملوّن</h1>
<p>فقرة عادية.</p>
<p class="highlight">فقرة مميزة بـ class.</p>
<p id="special">فقرة بـ id.</p>
<a href="#">رابط (مرّر الماوس)</a>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 20px; line-height: 1.7; }
.title { color: #0ea5e9; text-align: center; }
.highlight { background: #fef08a; padding: 6px 10px; border-radius: 6px; }
#special { color: crimson; font-weight: bold; }
a { color: #2563eb; text-decoration: none; }
a:hover { text-decoration: underline; color: #9333ea; }`,
          js: ``,
        },
      },
      task: "اعمل class جديد `.note` بخلفية رمادي فاتح وحدود يسار ملونة، وطبّقه على فقرة.",
      quiz: [
        {
          q: "أنهي محدد بيختار العناصر اللي ليها class اسمه card؟",
          options: ["#card", ".card", "card", "*card"],
          answer: 1,
        },
        {
          q: "أي من دول أعلى أولوية (specificity)؟",
          options: ["محدد وسم p", "محدد class", "محدد id", "كلهم نفس الأولوية"],
          answer: 2,
        },
        {
          q: "أحسن طريقة لإضافة CSS في مشروع كبير؟",
          options: ["inline style", "ملف .css خارجي", "وسم style في كل صفحة", "داخل JavaScript بس"],
          answer: 1,
        },
      ],
    },

    {
      slug: "box-model",
      title: "الـ Box Model",
      summary: "margin و padding و border وإزاي العناصر بتاخد مساحتها.",
      minutes: 9,
      blocks: [
        { type: "p", text: "أي عنصر في الصفحة هو **صندوق** مكوّن من 4 طبقات من جوه لبره: المحتوى (content) ← الحشو (padding) ← الإطار (border) ← الهامش (margin)." },
        {
          type: "code",
          lang: "css",
          code: `.box {
  width: 200px;
  padding: 20px;          /* مسافة جوه الإطار */
  border: 2px solid #0ea5e9;
  margin: 16px auto;      /* مسافة بره الإطار — auto بتوسّط العنصر */
  border-radius: 12px;
}

/* اختصارات */
.a { padding: 10px; }               /* الأربع جهات */
.b { padding: 10px 20px; }          /* فوق/تحت  يمين/شمال */
.c { padding: 5px 10px 15px 20px; } /* فوق يمين تحت شمال */`,
        },
        { type: "h", text: "box-sizing: الأهم!" },
        { type: "p", text: "افتراضياً، الـ `width` بتحسب المحتوى بس، فالعرض الفعلي = width + padding + border. ودي بتلخبط الحسابات. الحل المعتمد في كل المشاريع:" },
        {
          type: "code",
          lang: "css",
          code: `*, *::before, *::after {
  box-sizing: border-box; /* الـ width يشمل padding و border */
}`,
        },
        { type: "h", text: "display و position" },
        {
          type: "code",
          lang: "css",
          code: `.block { display: block; }        /* ياخد سطر كامل */
.inline { display: inline; }      /* على نفس السطر، مفيش width/height */
.inline-block { display: inline-block; }
.hidden { display: none; }

.parent { position: relative; }
.badge {
  position: absolute; /* بالنسبة لأقرب أب فيه position */
  top: 8px;
  inset-inline-end: 8px; /* يمين في LTR، شمال في RTL */
}`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<div class="box">
  <span class="badge">جديد</span>
  أنا صندوق! غيّر padding و margin و border.
</div>`,
          css: `* { box-sizing: border-box; }
body { font-family: system-ui, Tahoma, sans-serif; background: #f1f5f9; padding: 20px; }
.box {
  position: relative;
  width: 260px;
  padding: 24px;
  margin: 20px auto;
  border: 3px dashed #0ea5e9;
  border-radius: 14px;
  background: #fff;
}
.badge {
  position: absolute;
  top: -12px;
  inset-inline-end: 12px;
  background: #ef4444;
  color: #fff;
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 13px;
}`,
          js: ``,
        },
      },
      task: "كبّر الـ padding لـ 40px، وغيّر نوع الحد لـ solid، وشوف الصندوق بيتغير إزاي.",
      quiz: [
        {
          q: "المسافة اللي بره حدود العنصر اسمها؟",
          options: ["padding", "margin", "gap", "outline"],
          answer: 1,
        },
        {
          q: "box-sizing: border-box معناها إن width بتشمل؟",
          options: ["المحتوى بس", "المحتوى + padding + border", "margin كمان", "مفيش فرق"],
          answer: 1,
        },
        {
          q: "إزاي توسّط عنصر block أفقياً؟",
          options: ["margin: 0 auto مع width محدد", "text-align على العنصر نفسه", "float: center", "position: middle"],
          answer: 0,
        },
      ],
    },

    {
      slug: "flexbox",
      title: "Flexbox",
      summary: "ترتيب العناصر في صف أو عمود بسهولة.",
      minutes: 12,
      blocks: [
        { type: "p", text: "Flexbox نظام تخطيط **أحادي البُعد** (صف أو عمود). بنفعّله على الأب (container) بـ `display: flex` والأبناء (items) بيترتبوا تلقائياً." },
        {
          type: "code",
          lang: "css",
          code: `.container {
  display: flex;
  flex-direction: row;        /* row | column */
  justify-content: space-between; /* المحور الرئيسي */
  align-items: center;        /* المحور العرضي */
  gap: 16px;
  flex-wrap: wrap;
}

.item {
  flex: 1;   /* خد المساحة المتاحة بالتساوي */
}`,
        },
        {
          type: "list",
          items: [
            "`justify-content` بيوزّع على **المحور الرئيسي** (أفقي لو row).",
            "`align-items` بيوزّع على **المحور العرضي** (رأسي لو row).",
            "القيم الشائعة: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`.",
            "`gap` مسافة بين العناصر (أحسن من margin).",
          ],
        },
        { type: "tip", text: "أشهر استخدام: توسيط عنصر في النص تماماً: `display:flex; justify-content:center; align-items:center;` على الأب." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<div class="container">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 12px;
  height: 200px;
  background: #e2e8f0;
  border-radius: 12px;
  padding: 12px;
}
.item {
  background: #2563eb;
  color: #fff;
  padding: 20px 30px;
  border-radius: 8px;
  font-size: 22px;
}`,
          js: ``,
        },
      },
      task: "جرّب `flex-direction: column` و `justify-content: center`، وبعدين خلّي العنصر التاني `flex: 2`.",
      quiz: [
        {
          q: "إيه الخاصية اللي بتفعّل Flexbox؟",
          options: ["flex: on", "display: flex", "position: flex", "layout: flex"],
          answer: 1,
        },
        {
          q: "في flex-direction: row، justify-content بتتحكم في؟",
          options: ["المحور الأفقي", "المحور الرأسي", "الألوان", "الـ z-index"],
          answer: 0,
        },
        {
          q: "أنهي خاصية بتحط مسافة ثابتة بين عناصر flex؟",
          options: ["margin-all", "gap", "space", "padding-between"],
          answer: 1,
        },
      ],
    },

    {
      slug: "grid",
      title: "CSS Grid",
      summary: "تخطيط ثنائي الأبعاد: صفوف وأعمدة مع بعض.",
      minutes: 12,
      blocks: [
        { type: "p", text: "Grid نظام تخطيط **ثنائي الأبعاد**. مناسب لتخطيط الصفحة كلها أو معارض الكروت. Flexbox للترتيب في اتجاه واحد، و Grid للشبكات." },
        {
          type: "code",
          lang: "css",
          code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 أعمدة متساوية */
  gap: 16px;
}

/* شبكة متجاوبة بدون media queries */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

/* عنصر ياخد عمودين */
.wide { grid-column: span 2; }`,
        },
        { type: "tip", text: "وحدة `fr` (fraction) بتقسّم المساحة المتاحة. `1fr 2fr` يعني العمود التاني ضعف الأول." },
        { type: "h", text: "تخطيط صفحة بـ grid-template-areas" },
        {
          type: "code",
          lang: "css",
          code: `.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
header  { grid-area: header; }
aside   { grid-area: sidebar; }
main    { grid-area: main; }
footer  { grid-area: footer; }`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<div class="cards">
  <div class="card">1</div>
  <div class="card wide">2 (عريض)</div>
  <div class="card">3</div>
  <div class="card">4</div>
  <div class="card">5</div>
</div>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}
.card {
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  color: #fff;
  padding: 28px;
  border-radius: 12px;
  text-align: center;
  font-size: 20px;
}
.wide { grid-column: span 2; }`,
          js: ``,
        },
      },
      task: "صغّر عرض نافذة المعاينة وشوف الأعمدة بتتغير. وبعدين غيّر `minmax(120px, 1fr)` لـ `minmax(200px, 1fr)`.",
      quiz: [
        {
          q: "وحدة fr في Grid معناها؟",
          options: ["جزء من المساحة المتاحة", "بكسل ثابت", "نسبة من الشاشة بالكامل", "ارتفاع الخط"],
          answer: 0,
        },
        {
          q: "أنهي تخطيط الأنسب لشبكة كروت متعددة الصفوف والأعمدة؟",
          options: ["Grid", "float", "table", "inline"],
          answer: 0,
        },
      ],
    },

    {
      slug: "responsive-animation",
      title: "التصميم المتجاوب والحركة",
      summary: "media queries، الوحدات النسبية، transitions و animations.",
      minutes: 12,
      blocks: [
        { type: "h", text: "التصميم المتجاوب (Responsive)" },
        { type: "p", text: "لازم الصفحة تتشاف كويس على الموبايل والتابلت واللابتوب. أول خطوة: وسم الـ viewport في الـ head، وبعدين **Media Queries**." },
        {
          type: "code",
          lang: "css",
          code: `/* Mobile-first: الأساس للموبايل */
.container { padding: 16px; }
.menu { display: none; }

/* من 768px وطالع */
@media (min-width: 768px) {
  .container { padding: 32px; max-width: 960px; margin-inline: auto; }
  .menu { display: flex; }
}`,
        },
        {
          type: "list",
          items: [
            "`rem` نسبة لحجم خط الصفحة (الأفضل للخطوط والمسافات).",
            "`%` نسبة من الأب، و `vw` / `vh` نسبة من الشاشة.",
            "`clamp(min, ideal, max)` لقيمة مرنة: `font-size: clamp(1rem, 2.5vw, 2rem)`.",
          ],
        },
        { type: "h", text: "Transitions و Animations" },
        {
          type: "code",
          lang: "css",
          code: `.btn {
  background: #2563eb;
  transition: transform 0.2s ease, background 0.2s;
}
.btn:hover {
  background: #1d4ed8;
  transform: translateY(-3px) scale(1.05);
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.15); }
}
.heart { animation: pulse 1.2s ease-in-out infinite; }`,
        },
        { type: "tip", text: "حرّك `transform` و `opacity` بس قدر الإمكان — دول الأسرع لأن المتصفح بيستخدم كارت الشاشة." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<h1 class="title">متجاوب ومتحرك</h1>
<div class="heart">❤️</div>
<button class="btn">مرّر الماوس عليا</button>`,
          css: `body { font-family: system-ui, sans-serif; padding: 20px; text-align: center; }
.title { font-size: clamp(1.4rem, 5vw, 2.6rem); color: #0ea5e9; }
.heart { font-size: 60px; animation: pulse 1.2s ease-in-out infinite; }
@keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.25); } }
.btn {
  background: #2563eb; color: #fff; border: 0; padding: 12px 24px;
  border-radius: 8px; font-size: 16px; cursor: pointer;
  transition: transform .2s ease, background .2s;
}
.btn:hover { background: #7c3aed; transform: translateY(-4px) scale(1.05); }
@media (max-width: 400px) { body { background: #fef3c7; } }`,
          js: ``,
        },
      },
      task: "ضيف animation دوران للقلب باستخدام `transform: rotate(360deg)`.",
      quiz: [
        {
          q: "Mobile-first معناها؟",
          options: ["نكتب CSS الموبايل الأول وبعدين نضيف للشاشات الأكبر", "نكتب للديسكتوب الأول", "نخفي الموقع على الموبايل", "نستخدم px بس"],
          answer: 0,
        },
        {
          q: "أنهي خاصية الأنسب لحركة سلسة وسريعة؟",
          options: ["width", "top", "transform", "margin"],
          answer: 2,
        },
        {
          q: "إيه وظيفة @keyframes؟",
          options: ["تعريف خطوات animation", "استيراد خط", "تحديد الشاشة", "تعريف متغير"],
          answer: 0,
        },
      ],
    },
  ],
};
