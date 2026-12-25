// ============================================================
// مسار HTML — عدّل أو أضف دروس هنا. كل درس عبارة عن object.
// أنواع البلوكات: h | p | code | list | tip | warn
// ============================================================

export const html = {
  slug: "html",
  title: "HTML",
  icon: "🧱",
  color: "#e44d26",
  description: "هيكل أي صفحة ويب: العناوين، الفقرات، الروابط، الصور، الفورم والجداول.",
  lessons: [
    {
      slug: "intro",
      title: "مقدمة وهيكل الصفحة",
      summary: "يعني إيه HTML، وإزاي بتتكوّن أي صفحة ويب.",
      minutes: 8,
      blocks: [
        { type: "p", text: "HTML اختصار لـ HyperText Markup Language. هي **لغة وسم** (مش لغة برمجة) بتوصف محتوى الصفحة: ده عنوان، ده فقرة، ده صورة، ده رابط." },
        { type: "p", text: "المتصفح بيقرا الملف وبيحوّل الوسوم (tags) لعناصر مرئية. أغلب الوسوم ليها بداية ونهاية: `<p>` و `</p>`، والاتنين مع المحتوى اللي بينهم بيكوّنوا **عنصر (element)**." },
        { type: "h", text: "الهيكل الأساسي لأي صفحة" },
        {
          type: "code",
          lang: "html",
          title: "index.html",
          code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>صفحتي الأولى</title>
  </head>
  <body>
    <h1>أهلاً بالعالم</h1>
    <p>دي أول صفحة ويب أعملها.</p>
  </body>
</html>`,
        },
        {
          type: "list",
          items: [
            "`<!DOCTYPE html>` بتقول للمتصفح إن ده HTML5.",
            "`<html lang dir>` العنصر الجذر. `lang` للغة و `dir=\"rtl\"` للعربي.",
            "`<head>` معلومات عن الصفحة (العنوان، الترميز، ملفات CSS) — مش بتظهر في الصفحة.",
            "`<body>` كل اللي بيظهر للمستخدم.",
          ],
        },
        { type: "h", text: "العناوين والفقرات" },
        { type: "p", text: "فيه 6 مستويات للعناوين من `<h1>` (الأهم) لـ `<h6>`. استخدم `<h1>` مرة واحدة في الصفحة، وبعدها رتّب العناوين بالتسلسل. ده مهم لمحركات البحث (SEO) وللقارئات الصوتية." },
        { type: "tip", text: "الوسوم اللي ملهاش محتوى زي `<br />` و `<hr />` و `<img />` بتتسمى self-closing." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<h1>أهلاً بالعالم 👋</h1>
<h2>أنا بتعلم HTML</h2>
<p>ده <strong>أول</strong> درس، وبكتب <em>فقرة</em> عادية.</p>
<hr />
<p>جرّب تغيّر النص، أو أضف <code>&lt;h3&gt;</code> جديد.</p>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 16px; line-height: 1.7; }`,
          js: ``,
        },
      },
      task: "غيّر العنوان الرئيسي، وأضف فقرة جديدة تعرّف فيها بنفسك، وجرّب تحط `<h3>` تحت العنوان الفرعي.",
      quiz: [
        {
          q: "إيه الوسم اللي بيحتوي على المحتوى اللي بيظهر للمستخدم في الصفحة؟",
          options: ["<head>", "<body>", "<title>", "<meta>"],
          answer: 1,
          explain: "`<body>` فيه كل المحتوى المرئي. أما `<head>` فللمعلومات الوصفية.",
        },
        {
          q: "كام مرة المفروض نستخدم <h1> في الصفحة (كأفضل ممارسة)؟",
          options: ["مرة واحدة", "6 مرات", "مفيش حد أقصى ولا فرق", "ممنوع نهائياً"],
          answer: 0,
          explain: "عنوان رئيسي واحد بيوضح موضوع الصفحة للمتصفح ومحركات البحث.",
        },
        {
          q: "الخاصية dir=\"rtl\" في وسم html معناها؟",
          options: ["لغة الصفحة عربي", "اتجاه الكتابة من اليمين لليسار", "تشغيل الوضع الليلي", "منع الترجمة"],
          answer: 1,
        },
      ],
    },

    {
      slug: "text-links-media",
      title: "النصوص والروابط والصور والقوائم",
      summary: "كل العناصر اللي بتستخدمها كل يوم في أي محتوى.",
      minutes: 10,
      blocks: [
        { type: "h", text: "تنسيق النص" },
        {
          type: "code",
          lang: "html",
          code: `<p>
  نص <strong>مهم</strong> ونص <em>مائل</em> ونص <mark>مظلل</mark>
  <br />
  سطر جديد بدون فقرة جديدة، و H<sub>2</sub>O و x<sup>2</sup>.
</p>
<blockquote>اقتباس طويل بيتكتب هنا.</blockquote>
<pre><code>كود
  بمسافات محفوظة</code></pre>`,
        },
        { type: "h", text: "الروابط" },
        { type: "p", text: "وسم `<a>` (anchor) بياخد الخاصية `href` اللي هي وجهة الرابط. لو الرابط بيفتح موقع خارجي في تاب جديد ضيف `target=\"_blank\"` ومعاها `rel=\"noopener noreferrer\"` للأمان." },
        {
          type: "code",
          lang: "html",
          code: `<a href="https://developer.mozilla.org">موقع MDN</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">رابط في تاب جديد</a>
<a href="#footer">انزل لآخر الصفحة</a>
<a href="mailto:me@example.com">ابعتلي إيميل</a>`,
        },
        { type: "h", text: "الصور" },
        {
          type: "code",
          lang: "html",
          code: `<img src="cat.jpg" alt="قطة بيضاء نايمة على الكنبة" width="300" />`,
        },
        { type: "warn", text: "الخاصية `alt` إجبارية تقريباً: بتظهر لو الصورة ما اتحملتش، وبتقراها برامج قراءة الشاشة للمكفوفين." },
        { type: "h", text: "القوائم" },
        {
          type: "code",
          lang: "html",
          code: `<!-- قائمة غير مرتبة -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<!-- قائمة مرتبة -->
<ol>
  <li>اتعلم HTML</li>
  <li>اتعلم CSS</li>
  <li>اتعلم JS</li>
</ol>`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<h1>سيرتي الذاتية</h1>
<img src="https://picsum.photos/id/237/200/120" alt="كلب أسود صغير" />

<h2>مهاراتي</h2>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<h2>خطتي</h2>
<ol>
  <li>أكمل الكورس</li>
  <li>أعمل مشروع</li>
</ol>

<p>تواصل معايا على <a href="https://github.com" target="_blank">GitHub</a></p>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 16px; line-height: 1.7; }
img { border-radius: 8px; }`,
          js: ``,
        },
      },
      task: "أضف قائمة مرتبة بخطوات عمل الشاي، ورابط يودّي لموقعك المفضل.",
      quiz: [
        {
          q: "إيه الخاصية اللي بتحدد وجهة الرابط في وسم <a>؟",
          options: ["src", "href", "link", "target"],
          answer: 1,
        },
        {
          q: "ليه بنكتب alt في وسم الصورة؟",
          options: ["عشان تتحرك الصورة", "للوصول (Accessibility) ولو الصورة ما اتحملتش", "عشان نكبّر الصورة", "مش ضرورية خالص"],
          answer: 1,
        },
        {
          q: "أنهي وسم يستخدم لقائمة بأرقام؟",
          options: ["<ul>", "<ol>", "<li>", "<dl>"],
          answer: 1,
          explain: "`ol` = ordered list، و `ul` = unordered list.",
        },
      ],
    },

    {
      slug: "semantic",
      title: "العناصر الدلالية والتنظيم",
      summary: "header و nav و main و section... وليه أحسن من div.",
      minutes: 8,
      blocks: [
        { type: "p", text: "العناصر الدلالية (Semantic) هي وسوم اسمها بيوضّح دورها. بدل ما نكتب `<div>` في كل حتة، بنستخدم وسم يعبّر عن معنى الجزء ده. الفايدة: SEO أفضل، وسهولة وصول للمكفوفين، وكود أنضف." },
        {
          type: "code",
          lang: "html",
          code: `<body>
  <header>
    <h1>مدونتي</h1>
    <nav>
      <a href="/">الرئيسية</a>
      <a href="/about">عني</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>عنوان المقال</h2>
      <p>محتوى المقال...</p>
    </article>

    <aside>مقالات ذات صلة</aside>
  </main>

  <footer>© 2026 كل الحقوق محفوظة</footer>
</body>`,
        },
        {
          type: "list",
          items: [
            "`<header>` رأس الصفحة أو القسم (لوجو، عنوان).",
            "`<nav>` روابط التنقل الرئيسية.",
            "`<main>` المحتوى الأساسي (مرة واحدة في الصفحة).",
            "`<section>` قسم من المحتوى له عنوان.",
            "`<article>` محتوى مستقل (مقال، منشور).",
            "`<aside>` محتوى جانبي.",
            "`<footer>` تذييل الصفحة أو القسم.",
          ],
        },
        { type: "tip", text: "`<div>` و `<span>` مالهمش معنى — استخدمهم لما مفيش وسم دلالي مناسب، غالباً للتنسيق بالـ CSS. الـ div عنصر block، والـ span عنصر inline." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<header>
  <h1>مدونتي</h1>
  <nav><a href="#">الرئيسية</a> | <a href="#">عني</a></nav>
</header>
<main>
  <article>
    <h2>أول مقال</h2>
    <p>أهلاً! ده محتوى المقال.</p>
  </article>
  <aside>📌 نصيحة: استخدم وسوم دلالية.</aside>
</main>
<footer>© 2026</footer>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; margin: 0; }
header, footer { background: #1e293b; color: #fff; padding: 12px 20px; }
header a { color: #7dd3fc; }
main { padding: 20px; }
aside { background: #fef3c7; padding: 10px; border-radius: 8px; margin-top: 12px; }`,
          js: ``,
        },
      },
      task: "أضف `<section>` فيه عنوان وفقرة، وغيّر لون الهيدر من تاب CSS.",
      quiz: [
        {
          q: "أنهي وسم مناسب لقائمة روابط التنقل الرئيسية؟",
          options: ["<aside>", "<nav>", "<section>", "<span>"],
          answer: 1,
        },
        {
          q: "إيه الفرق بين div و span؟",
          options: ["div عنصر block و span عنصر inline", "مفيش فرق", "span أكبر", "div للنصوص بس"],
          answer: 0,
        },
      ],
    },

    {
      slug: "forms-tables",
      title: "الفورم والجداول",
      summary: "إزاي تاخد بيانات من المستخدم وتعرض بيانات في جدول.",
      minutes: 12,
      blocks: [
        { type: "h", text: "الفورم (Form)" },
        { type: "p", text: "الفورم بيجمع مدخلات المستخدم. كل حقل ليه `<label>` مربوط بيه عن طريق `for` = `id`، عشان لما تضغط على النص يتفعّل الحقل." },
        {
          type: "code",
          lang: "html",
          code: `<form>
  <label for="name">الاسم</label>
  <input id="name" name="name" type="text" required placeholder="اكتب اسمك" />

  <label for="email">الإيميل</label>
  <input id="email" name="email" type="email" required />

  <label for="age">السن</label>
  <input id="age" name="age" type="number" min="10" max="99" />

  <label for="track">المسار</label>
  <select id="track" name="track">
    <option value="html">HTML</option>
    <option value="react">React</option>
  </select>

  <label><input type="checkbox" name="agree" /> موافق على الشروط</label>

  <textarea name="msg" rows="3" placeholder="رسالتك"></textarea>

  <button type="submit">إرسال</button>
</form>`,
        },
        { type: "tip", text: "أنواع `input` كتير: text, email, password, number, date, color, range, file, checkbox, radio. المتصفح بيعمل validation تلقائي مع `required` و `type=\"email\"`." },
        { type: "h", text: "الجداول" },
        {
          type: "code",
          lang: "html",
          code: `<table>
  <thead>
    <tr><th>المسار</th><th>عدد الدروس</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML</td><td>4</td></tr>
    <tr><td>CSS</td><td>5</td></tr>
  </tbody>
</table>`,
        },
        { type: "warn", text: "الجداول لعرض **بيانات** بس. ما تستخدمهاش لعمل تخطيط الصفحة (layout) — ده شغل Flexbox و Grid." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<form id="signup">
  <h2>سجّل معانا</h2>
  <label for="n">الاسم</label>
  <input id="n" name="n" required placeholder="اسمك" />

  <label for="e">الإيميل</label>
  <input id="e" type="email" required placeholder="you@mail.com" />

  <label for="t">المسار</label>
  <select id="t">
    <option>HTML</option><option>CSS</option><option>React</option>
  </select>

  <button>إرسال</button>
</form>

<table>
  <tr><th>المسار</th><th>الدروس</th></tr>
  <tr><td>HTML</td><td>4</td></tr>
  <tr><td>CSS</td><td>5</td></tr>
</table>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 16px; }
form { display: grid; gap: 8px; max-width: 320px; margin-bottom: 20px; }
input, select, button { padding: 8px; font: inherit; }
button { background: #2563eb; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }
table { border-collapse: collapse; }
th, td { border: 1px solid #94a3b8; padding: 6px 14px; }
th { background: #e2e8f0; }`,
          js: `document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("اتبعت الفورم باسم:", document.getElementById("n").value);
});`,
        },
      },
      task: "أضف حقل password وحقل textarea، وجرّب تسيب حقل required فاضي وتضغط إرسال.",
      quiz: [
        {
          q: "إزاي بنربط label بحقل input؟",
          options: ["for في الـ label = id في الـ input", "class متطابق", "الاتنين جوه بعض بس", "مش ممكن"],
          answer: 0,
        },
        {
          q: "الخاصية اللي بتمنع إرسال الفورم لو الحقل فاضي؟",
          options: ["disabled", "required", "readonly", "hidden"],
          answer: 1,
        },
        {
          q: "إيه الاستخدام الصحيح لوسم <table>؟",
          options: ["تخطيط الصفحة", "عرض بيانات جدولية", "عمل قوائم تنقل", "تنسيق الصور"],
          answer: 1,
        },
      ],
    },
  ],
};
