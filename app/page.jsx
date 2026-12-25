import Link from "next/link";
import { tracks, allLessonKeys } from "@/data";
import TrackProgress from "@/components/TrackProgress";
import ResetProgress from "@/components/ResetProgress";

export default function Home() {
  const totalLessons = allLessonKeys.length;

  return (
    <div className="container">
      <section className="hero">
        <p className="eyebrow">تعلّم بالممارسة</p>
        <h1>
          ابدأ رحلتك في <span className="grad">الفرونت إند</span> من الصفر
        </h1>
        <p className="lead">
          {totalLessons} درس تفاعلي بالعربي يغطّي HTML و CSS و JavaScript و React و Next.js —
          كل درس فيه شرح، أمثلة، محرر كود حي تجرّب فيه بنفسك، واختبار سريع.
        </p>
        <div className="hero-actions">
          <Link href="/learn/html/intro" className="btn btn-lg">ابدأ أول درس ←</Link>
          <Link href="/playground" className="btn btn-lg btn-ghost">افتح المحرر الحر</Link>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>خطة التعلّم</h2>
          <ResetProgress />
        </div>
        <TrackProgress items={allLessonKeys} />

        <div className="track-grid">
          {tracks.map((t, i) => (
            <Link
              key={t.slug}
              href={`/learn/${t.slug}`}
              className="track-card"
              style={{ "--accent": t.color }}
            >
              <div className="track-icon">{t.icon}</div>
              <span className="step">المرحلة {i + 1}</span>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              <TrackProgress items={t.lessons.map((l) => `${t.slug}/${l.slug}`)} />
              <span className="small muted">{t.lessons.length} دروس</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="features">
        <div className="feature"><span>🧪</span><h3>محرر حي</h3><p>عدّل الكود وشوف النتيجة فوراً مع Console مدمج.</p></div>
        <div className="feature"><span>📝</span><h3>اختبارات</h3><p>اختبر فهمك بعد كل درس واحفظ أفضل نتيجة.</p></div>
        <div className="feature"><span>📈</span><h3>تتبع التقدم</h3><p>تقدمك بيتحفظ في المتصفح تلقائياً.</p></div>
        <div className="feature"><span>🌓</span><h3>وضع ليلي</h3><p>مريح للعين في أي وقت.</p></div>
      </section>
    </div>
  );
}
