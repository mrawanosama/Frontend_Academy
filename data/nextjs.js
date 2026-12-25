// ============================================================
// مسار Next.js (App Router) — دروس كود فقط (من غير playground)
// ============================================================

export const nextjs = {
  slug: "nextjs",
  title: "Next.js",
  icon: "▲",
  color: "#94a3b8",
  description: "فريمورك React للإنتاج: Routing بالملفات، Server Components، وRoute Handlers.",
  lessons: [
    {
      slug: "routing-layouts",
      title: "الـ Routing والـ Layouts",
      summary: "الصفحات بتتعمل بمجرد إنشاء مجلدات وملفات.",
      minutes: 10,
      blocks: [
        { type: "p", text: "في Next.js (App Router) كل مجلد جوه `app/` بيمثل مسار (route)، والملف `page.js` فيه هو اللي بيظهر. ده نفس بنية المشروع اللي انت شغّال عليه دلوقتي!" },
        {
          type: "code",
          lang: "bash",
          title: "هيكل المجلدات",
          code: `app/
  layout.js            → الـ layout الرئيسي (بيلف كل الصفحات)
  page.js              → /
  about/page.js        → /about
  blog/
    page.js            → /blog
    [slug]/page.js     → /blog/أي-حاجة  (مسار ديناميكي)
  not-found.js         → صفحة 404`,
        },
        { type: "h", text: "صفحة و layout" },
        {
          type: "code",
          lang: "jsx",
          code: `// app/layout.js
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <nav>...</nav>
        {children}
      </body>
    </html>
  );
}

// app/blog/[slug]/page.js  (في Next 15+ الـ params هي Promise)
export default async function Post({ params }) {
  const { slug } = await params;
  return <h1>مقال: {slug}</h1>;
}`,
        },
        { type: "h", text: "التنقل بين الصفحات" },
        {
          type: "code",
          lang: "jsx",
          code: `import Link from "next/link";

<Link href="/about">عنّا</Link>`,
        },
        { type: "tip", text: "`Link` بيعمل تنقل سريع من غير reload كامل، وبيحمّل الصفحات مسبقاً (prefetch) لما تظهر في الشاشة." },
      ],
      playground: null,
      task: "أنشئ مجلد `app/about/page.js` وأضف رابط ليه في `components/Navbar.js` في المشروع ده.",
      quiz: [
        {
          q: "إيه الملف اللي بيعرض محتوى المسار في App Router؟",
          options: ["index.js", "page.js", "route.html", "main.js"],
          answer: 1,
        },
        {
          q: "إزاي بنعمل مسار ديناميكي زي /blog/hello؟",
          options: ["مجلد [slug]", "مجلد :slug", "ملف slug.html", "مجلد {slug}"],
          answer: 0,
        },
        {
          q: "أنهي مكوّن بنستخدمه للتنقل الداخلي؟",
          options: ["<a> عادي", "<Link> من next/link", "<Route>", "<Navigate>"],
          answer: 1,
        },
      ],
    },

    {
      slug: "server-client",
      title: "Server و Client Components وجلب البيانات",
      summary: "امتى تستخدم \"use client\" وإزاي تجيب بيانات.",
      minutes: 12,
      blocks: [
        { type: "p", text: "افتراضياً كل الكومبوننتات في App Router هي **Server Components**: بتتنفذ على السيرفر، وممكن تقرا بيانات مباشرة وبتبعت HTML جاهز للمتصفح (من غير JavaScript زيادة). لو محتاج تفاعل (state, events, hooks, localStorage) بتكتب `\"use client\"` في أول الملف." },
        {
          type: "code",
          lang: "jsx",
          title: "Server Component (افتراضي)",
          code: `// app/users/page.js
export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}`,
        },
        {
          type: "code",
          lang: "jsx",
          title: "Client Component",
          code: `"use client";
import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return <button onClick={() => setLiked(!liked)}>{liked ? "❤️" : "🤍"}</button>;
}`,
        },
        {
          type: "list",
          items: [
            "Server: جلب بيانات، أسرار (API keys)، تقليل حجم JS، SEO ممتاز.",
            "Client: `useState`, `useEffect`, أحداث الماوس والكيبورد، APIs المتصفح.",
            "ينفع Server Component يعرض Client Component جواه (والعكس بتمرير children).",
          ],
        },
        { type: "h", text: "Route Handlers (API)" },
        {
          type: "code",
          lang: "js",
          title: "app/api/hello/route.js",
          code: `export async function GET() {
  return Response.json({ message: "أهلاً من الـ API" });
}

export async function POST(request) {
  const body = await request.json();
  return Response.json({ received: body }, { status: 201 });
}`,
        },
        { type: "tip", text: "للنشر: `npm run build` ثم ارفع المشروع على Vercel (أو أي استضافة Node). المشروع ده نفسه جاهز للنشر." },
      ],
      playground: null,
      task: "اعمل `app/api/hello/route.js` وافتح /api/hello في المتصفح.",
      quiz: [
        {
          q: "الكومبوننت في App Router افتراضياً بيكون؟",
          options: ["Client Component", "Server Component", "Static HTML", "Web Worker"],
          answer: 1,
        },
        {
          q: "امتى لازم نكتب \"use client\"؟",
          options: ["لما نستخدم useState أو أحداث", "دايماً", "لما نجيب بيانات من API", "لما نستخدم Link"],
          answer: 0,
        },
        {
          q: "ملف route.js جوه app/api بيستخدم لـ؟",
          options: ["تعريف API endpoints", "تنسيق CSS", "عمل layout", "تخزين الصور"],
          answer: 0,
        },
      ],
    },
  ],
};
