// ============================================================
// مسار JavaScript
// ملاحظة: الأكواد جوه template literals، فعلامة ` بتتكتب \` وعلامة ${ بتتكتب \${
// ============================================================

export const javascript = {
  slug: "javascript",
  title: "JavaScript",
  icon: "⚡",
  color: "#f7df1e",
  description: "لغة البرمجة اللي بتخلّي الصفحة حيّة: متغيرات، دوال، DOM، أحداث، وبيانات من الإنترنت.",
  lessons: [
    {
      slug: "variables-types",
      title: "المتغيرات والأنواع",
      summary: "let و const، الأرقام والنصوص، وtemplate literals.",
      minutes: 10,
      blocks: [
        { type: "p", text: "المتغير هو **صندوق بنخزّن فيه قيمة**. في JavaScript الحديثة بنستخدم `const` للقيم اللي مش هتتغير و `let` للقيم اللي هتتغير. تجنّب `var`." },
        {
          type: "code",
          lang: "js",
          code: `const name = "أحمد";   // نص (string)
let age = 25;          // رقم (number)
const isStudent = true;// منطقي (boolean)
let nothing = null;    // قيمة فاضية مقصودة
let notSet;            // undefined

age = 26;              // مسموح مع let
// name = "علي";       // خطأ! const مينفعش تتغير`,
        },
        { type: "h", text: "الأنواع الأساسية" },
        {
          type: "code",
          lang: "js",
          code: `console.log(typeof "hi");     // "string"
console.log(typeof 42);       // "number"
console.log(typeof true);     // "boolean"
console.log(typeof undefined);// "undefined"
console.log(typeof {});       // "object"
console.log(typeof []);       // "object" (المصفوفة نوعها object كمان!)`,
        },
        { type: "h", text: "Template literals" },
        {
          type: "code",
          lang: "js",
          code: `const user = "سارة";
const score = 90;
console.log(\`أهلاً \${user}، درجتك \${score + 5}\`);`,
        },
        { type: "h", text: "المقارنة" },
        { type: "warn", text: "استخدم دايماً `===` (تساوي صارم) بدل `==`. فمثلاً `0 == \"0\"` بترجع true لكن `0 === \"0\"` بترجع false." },
        {
          type: "code",
          lang: "js",
          code: `console.log(5 === 5);   // true
console.log(5 === "5"); // false
console.log(5 !== 3);   // true
console.log(10 % 3);    // 1 (باقي القسمة)
console.log("a" + "b"); // "ab"`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<p>افتح الـ Console تحت 👇</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }`,
          js: `const name = "منى";
let age = 22;
age = age + 1;

console.log(\`أهلاً \${name}، عمرك السنة الجاية \${age}\`);
console.log(typeof name, typeof age);
console.log(5 === "5", 5 == "5");`,
        },
      },
      task: "اعمل متغيرين للسعر والكمية، واطبع الإجمالي باستخدام template literal.",
      quiz: [
        {
          q: "أنهي كلمة تستخدمها لمتغير ثابت مش هيتغير؟",
          options: ["var", "let", "const", "static"],
          answer: 2,
        },
        {
          q: "إيه ناتج  5 === \"5\" ؟",
          options: ["true", "false", "undefined", "خطأ"],
          answer: 1,
          explain: "التساوي الصارم بيقارن النوع كمان: رقم ≠ نص.",
        },
        {
          q: "أنهي علامة بنستخدمها في template literals؟",
          options: ["' '", "\" \"", "` `", "< >"],
          answer: 2,
        },
      ],
    },

    {
      slug: "control-flow",
      title: "الشروط والتكرار",
      summary: "if و switch و for و while.",
      minutes: 10,
      blocks: [
        { type: "h", text: "الشروط" },
        {
          type: "code",
          lang: "js",
          code: `const score = 72;

if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 60) {
  console.log("ناجح");
} else {
  console.log("راسب");
}

// ternary: اختصار لشرط بسيط
const status = score >= 60 ? "ناجح" : "راسب";

// && و || و !
const age = 20, hasId = true;
if (age >= 18 && hasId) console.log("مسموح بالدخول");`,
        },
        { type: "tip", text: "القيم الـ falsy: `false, 0, \"\", null, undefined, NaN`. أي قيمة تانية truthy. مفيدة جداً في الشروط." },
        { type: "h", text: "الحلقات التكرارية" },
        {
          type: "code",
          lang: "js",
          code: `// for
for (let i = 1; i <= 5; i++) {
  console.log("الرقم", i);
}

// while
let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}

// for...of للمصفوفات
const fruits = ["تفاح", "موز", "برتقال"];
for (const fruit of fruits) {
  console.log(fruit);
}`,
        },
        { type: "warn", text: "انتبه من الحلقات اللانهائية: تأكد إن الشرط هيبقى false في وقت ما." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<p>مثال FizzBuzz في الـ Console 👇</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }`,
          js: `for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}`,
        },
      },
      task: "عدّل الكود يطبع الأعداد الزوجية بس من 1 لـ 20.",
      quiz: [
        {
          q: "إيه الـ falsy value من دول؟",
          options: ["\"0\"", "[]", "0", "\"false\""],
          answer: 2,
        },
        {
          q: "أنهي حلقة الأنسب للمرور على عناصر مصفوفة؟",
          options: ["for...of", "while(true)", "do...until", "loop"],
          answer: 0,
        },
      ],
    },

    {
      slug: "functions",
      title: "الدوال (Functions)",
      summary: "تعريف الدوال، arrow functions، والـ scope.",
      minutes: 10,
      blocks: [
        { type: "p", text: "الدالة كتلة كود قابلة لإعادة الاستخدام. بتاخد مدخلات (parameters) وممكن ترجّع قيمة بـ `return`." },
        {
          type: "code",
          lang: "js",
          code: `// دالة عادية
function add(a, b) {
  return a + b;
}

// Arrow function
const multiply = (a, b) => a * b;

// قيمة افتراضية للـ parameter
const greet = (name = "ضيف") => \`أهلاً \${name}\`;

console.log(add(2, 3));      // 5
console.log(multiply(4, 5)); // 20
console.log(greet());        // أهلاً ضيف`,
        },
        { type: "h", text: "الـ Scope" },
        { type: "p", text: "المتغير المُعرَّف بـ `let/const` جوه `{ }` بيعيش جواها بس (block scope). والدالة تقدر تشوف المتغيرات من الـ scope اللي حواليها." },
        {
          type: "code",
          lang: "js",
          code: `const x = "global";

function test() {
  const y = "local";
  console.log(x, y); // شايف الاتنين
}
test();
// console.log(y); // خطأ: y مش موجود بره`,
        },
        { type: "h", text: "Closure" },
        { type: "p", text: "الدالة بتفتكر المتغيرات من المكان اللي اتعرّفت فيه حتى بعد ما الدالة الخارجية تخلص. ده أساس الـ hooks في React!" },
        {
          type: "code",
          lang: "js",
          code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const counter = makeCounter();
console.log(counter(), counter(), counter()); // 1 2 3`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<p>الدوال في الـ Console 👇</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }`,
          js: `const square = (n) => n * n;
const isEven = (n) => n % 2 === 0;

function makeCounter() {
  let count = 0;
  return () => ++count;
}

const c = makeCounter();
console.log(square(7), isEven(10));
console.log(c(), c(), c());`,
        },
      },
      task: "اكتب دالة `celsiusToF(c)` تحوّل من مئوي لفهرنهايت: (c × 9/5) + 32.",
      quiz: [
        {
          q: "إيه الـ arrow function الصحيحة اللي بترجّع ضعف الرقم؟",
          options: ["n => n * 2", "function => n * 2", "n -> n * 2", "(n) { n * 2 }"],
          answer: 0,
        },
        {
          q: "الـ closure معناها؟",
          options: ["الدالة بتفتكر متغيرات المكان اللي اتعرّفت فيه", "إغلاق المتصفح", "دالة بدون اسم", "خطأ في الكود"],
          answer: 0,
        },
      ],
    },

    {
      slug: "arrays-objects",
      title: "المصفوفات والـ Objects",
      summary: "map و filter و reduce، destructuring، و spread.",
      minutes: 14,
      blocks: [
        { type: "h", text: "الـ Objects" },
        {
          type: "code",
          lang: "js",
          code: `const user = {
  name: "كريم",
  age: 28,
  skills: ["HTML", "CSS"],
  address: { city: "القاهرة" },
};

console.log(user.name);          // نقطة
console.log(user["age"]);        // أقواس
console.log(user.address?.city); // optional chaining
user.job = "Developer";          // إضافة خاصية`,
        },
        { type: "h", text: "المصفوفات وأهم دوالها" },
        {
          type: "code",
          lang: "js",
          code: `const nums = [1, 2, 3, 4, 5];

nums.push(6);                         // يضيف في الآخر
const doubled = nums.map(n => n * 2);        // يحوّل كل عنصر
const evens = nums.filter(n => n % 2 === 0); // يفلتر
const sum = nums.reduce((acc, n) => acc + n, 0); // يجمّع في قيمة واحدة
const found = nums.find(n => n > 3);         // أول عنصر مطابق
console.log(nums.includes(3));       // true`,
        },
        { type: "tip", text: "`map` و `filter` بيرجّعوا مصفوفة **جديدة** ومش بيعدّلوا الأصلية. ده مهم جداً في React." },
        { type: "h", text: "Destructuring و Spread" },
        {
          type: "code",
          lang: "js",
          code: `const { name, age } = { name: "منى", age: 22 };
const [first, second] = ["a", "b", "c"];

// Spread: نسخ ودمج بدون تعديل الأصل
const arr2 = [...[1, 2], 3];             // [1,2,3]
const user2 = { ...{ name: "علي" }, age: 30 }; // {name, age}`,
        },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<p>شوف الـ Console 👇</p>`,
          css: `body { font-family: system-ui, sans-serif; padding: 16px; }`,
          js: `const products = [
  { name: "لابتوب", price: 15000, inStock: true },
  { name: "ماوس", price: 300, inStock: false },
  { name: "كيبورد", price: 800, inStock: true },
];

const available = products.filter(p => p.inStock);
const names = available.map(p => p.name);
const total = available.reduce((sum, p) => sum + p.price, 0);

console.log(names);
console.log("الإجمالي:", total);
console.log({ ...products[0], price: 14000 });`,
        },
      },
      task: "اطبع أسماء المنتجات اللي سعرها أقل من 1000 فقط.",
      quiz: [
        {
          q: "أنهي دالة بتحوّل كل عنصر في المصفوفة وترجّع مصفوفة جديدة؟",
          options: ["forEach", "map", "find", "push"],
          answer: 1,
        },
        {
          q: "إيه ناتج [...[1,2], 3] ؟",
          options: ["[[1,2],3]", "[1,2,3]", "[3,1,2]", "خطأ"],
          answer: 1,
        },
        {
          q: "إيه فايدة ?. (optional chaining)؟",
          options: ["تمنع الخطأ لو الخاصية مش موجودة", "تحذف الخاصية", "تعمل loop", "تغيّر النوع"],
          answer: 0,
        },
      ],
    },

    {
      slug: "dom-events",
      title: "الـ DOM والأحداث",
      summary: "إزاي JavaScript بتتحكم في الصفحة وتتفاعل مع المستخدم.",
      minutes: 14,
      blocks: [
        { type: "p", text: "الـ DOM (Document Object Model) هو تمثيل الصفحة كشجرة من الكائنات. بنقدر بـ JavaScript نختار عنصر، نغيّر محتواه وشكله، ونسمع لأحداث المستخدم." },
        {
          type: "code",
          lang: "js",
          code: `// اختيار عناصر
const title = document.querySelector("#title");
const items = document.querySelectorAll(".item");

// تعديل
title.textContent = "عنوان جديد";
title.style.color = "tomato";
title.classList.add("active");
title.classList.toggle("dark");

// إنشاء عنصر جديد
const li = document.createElement("li");
li.textContent = "عنصر جديد";
document.querySelector("ul").append(li);`,
        },
        { type: "h", text: "الأحداث (Events)" },
        {
          type: "code",
          lang: "js",
          code: `const btn = document.querySelector("button");

btn.addEventListener("click", (event) => {
  console.log("اتضغط!", event.target);
});

input.addEventListener("input", (e) => {
  console.log("القيمة:", e.target.value);
});

form.addEventListener("submit", (e) => {
  e.preventDefault(); // منع إعادة تحميل الصفحة
});`,
        },
        { type: "tip", text: "استخدم `textContent` بدل `innerHTML` لما تعرض نص جاي من المستخدم — عشان تتجنب ثغرات XSS." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<h2>قائمة المهام</h2>
<form id="form">
  <input id="task" placeholder="اكتب مهمة..." required />
  <button>إضافة</button>
</form>
<ul id="list"></ul>
<p id="count">عدد المهام: 0</p>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 16px; }
input, button { padding: 8px; font: inherit; }
button { background: #2563eb; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }
li { cursor: pointer; padding: 4px 0; }
li.done { text-decoration: line-through; opacity: .5; }`,
          js: `const form = document.getElementById("form");
const input = document.getElementById("task");
const list = document.getElementById("list");
const count = document.getElementById("count");

function updateCount() {
  count.textContent = "عدد المهام: " + list.children.length;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = input.value;
  li.addEventListener("click", () => li.classList.toggle("done"));
  li.addEventListener("dblclick", () => { li.remove(); updateCount(); });
  list.append(li);
  input.value = "";
  updateCount();
});`,
        },
      },
      task: "أضف زرار \"مسح الكل\" يفضّي القائمة.",
      quiz: [
        {
          q: "أنهي دالة بتختار أول عنصر مطابق لمحدد CSS؟",
          options: ["getElement()", "querySelector()", "select()", "find()"],
          answer: 1,
        },
        {
          q: "وظيفة event.preventDefault() في submit؟",
          options: ["تمنع السلوك الافتراضي (إعادة تحميل الصفحة)", "تحذف الفورم", "تعمل validation", "تغلق الصفحة"],
          answer: 0,
        },
        {
          q: "إيه الأكثر أماناً لعرض نص المستخدم؟",
          options: ["innerHTML", "textContent", "outerHTML", "document.write"],
          answer: 1,
        },
      ],
    },

    {
      slug: "async",
      title: "البرمجة غير المتزامنة و fetch",
      summary: "setTimeout و Promises و async/await وجلب البيانات من API.",
      minutes: 14,
      blocks: [
        { type: "p", text: "JavaScript بتشتغل على thread واحد، فالعمليات البطيئة (طلب إنترنت، مؤقت) بتتنفذ في الخلفية من غير ما توقف الصفحة. لما تخلص بنتعامل مع النتيجة." },
        {
          type: "code",
          lang: "js",
          code: `console.log("1");
setTimeout(() => console.log("2 (بعد ثانية)"), 1000);
console.log("3");
// الترتيب: 1 ثم 3 ثم 2`,
        },
        { type: "h", text: "Promises و async/await" },
        {
          type: "code",
          lang: "js",
          code: `// Promise
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => console.log(user.name))
  .catch(err => console.error(err));

// async/await: أسهل في القراءة
async function getUser(id) {
  try {
    const res = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
    if (!res.ok) throw new Error("فشل الطلب: " + res.status);
    const user = await res.json();
    return user;
  } catch (err) {
    console.error("خطأ:", err.message);
  }
}`,
        },
        { type: "tip", text: "`await` بتشتغل جوه دالة `async` بس. و `fetch` مش بترمي خطأ لو السيرفر رجّع 404 — لازم تفحص `res.ok` بنفسك." },
      ],
      playground: {
        mode: "web",
        initial: {
          html: `<button id="btn">هات مستخدم عشوائي</button>
<div id="out">...</div>`,
          css: `body { font-family: system-ui, Tahoma, sans-serif; padding: 16px; }
button { padding: 8px 16px; font: inherit; cursor: pointer; }
#out { margin-top: 12px; padding: 12px; background: #f1f5f9; border-radius: 8px; }`,
          js: `const out = document.getElementById("out");

async function loadUser() {
  out.textContent = "جاري التحميل...";
  try {
    const id = Math.floor(Math.random() * 10) + 1;
    const res = await fetch("https://jsonplaceholder.typicode.com/users/" + id);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const u = await res.json();
    out.textContent = u.name + " — " + u.email;
    console.log(u);
  } catch (e) {
    out.textContent = "حصل خطأ: " + e.message;
  }
}

document.getElementById("btn").addEventListener("click", loadUser);`,
        },
      },
      task: "اعرض كمان اسم الشركة (`u.company.name`) في النتيجة.",
      quiz: [
        {
          q: "إيه ترتيب الطباعة: console.log(1); setTimeout(()=>console.log(2),0); console.log(3);",
          options: ["1 2 3", "1 3 2", "2 1 3", "3 2 1"],
          answer: 1,
          explain: "الـ callback بتاع setTimeout بيتنفذ بعد ما الكود المتزامن يخلص.",
        },
        {
          q: "await ينفع تتكتب فين؟",
          options: ["في أي مكان", "جوه دالة async (أو top-level في modules)", "جوه loops بس", "مع var بس"],
          answer: 1,
        },
        {
          q: "fetch بترمي خطأ تلقائي لو السيرفر رجّع 404؟",
          options: ["أيوه", "لأ، لازم نفحص res.ok", "بس مع POST", "بس مع JSON"],
          answer: 1,
        },
      ],
    },
  ],
};
