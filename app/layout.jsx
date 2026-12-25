import "./globals.css";
import Navbar from "@/components/Navbar";
import { ProgressProvider } from "@/components/ProgressProvider";

export const metadata = {
  title: "أكاديمية الفرونت إند | HTML • CSS • JavaScript • React • Next.js",
  description:
    "تعلّم أساسيات الفرونت إند خطوة بخطوة بالعربي: دروس تفاعلية، محرر أكواد حي، اختبارات، وتتبع للتقدم.",
};

// سكريبت صغير بيطبق الثيم المحفوظ قبل ما الصفحة تظهر (عشان ما يحصلش وميض)
const themeScript = `
try {
  var t = localStorage.getItem("fe-theme");
  if (!t) t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ProgressProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="footer">
            <p>
              أكاديمية الفرونت إند — مشروع Next.js تعليمي. عدّل في الملفات براحتك
              ✨
            </p>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
