import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson, tracks } from "@/data";
import LessonContent, { Inline } from "@/components/LessonContent";
import Playground from "@/components/Playground";
import Quiz from "@/components/Quiz";
import LessonActions from "@/components/LessonActions";

export function generateStaticParams() {
  return tracks.flatMap((t) =>
    t.lessons.map((l) => ({ track: t.slug, lesson: l.slug }))
  );
}

export async function generateMetadata({ params }) {
  const { track, lesson } = await params;
  const { lesson: l } = getLesson(track, lesson);
  return { title: l ? `${l.title} | أكاديمية الفرونت إند` : "غير موجود" };
}

export default async function LessonPage({ params }) {
  const { track: trackSlug, lesson: lessonSlug } = await params;
  const { track, lesson, prev, next } = getLesson(trackSlug, lessonSlug);
  if (!track || !lesson) notFound();

  const key = `${track.slug}/${lesson.slug}`;

  return (
    <article>
      <p className="crumbs">
        <Link href="/">الرئيسية</Link> / <Link href={`/learn/${track.slug}`}>{track.title}</Link>
      </p>
      <h1>{lesson.title}</h1>
      <p className="muted">⏱ {lesson.minutes} دقايق • {lesson.summary}</p>

      <LessonContent blocks={lesson.blocks} />

      {lesson.playground && (
        <Playground
          mode={lesson.playground.mode}
          initial={lesson.playground.initial}
          title="جرّب بنفسك"
        />
      )}

      {lesson.task && (
        <div className="callout task">
          🎯 <strong>تمرين:</strong> <Inline text={lesson.task} />
        </div>
      )}

      <Quiz questions={lesson.quiz} progressKey={key} />

      <div className="lesson-footer">
        <LessonActions progressKey={key} />
        <div className="pager">
          {prev ? (
            <Link href={`/learn/${track.slug}/${prev.slug}`} className="btn btn-ghost">→ {prev.title}</Link>
          ) : <span />}
          {next ? (
            <Link href={`/learn/${track.slug}/${next.slug}`} className="btn">{next.title} ←</Link>
          ) : (
            <Link href="/" className="btn">🎉 خلّصت المسار — الرئيسية</Link>
          )}
        </div>
      </div>
    </article>
  );
}
