import { html } from "./html";
import { css } from "./css";
import { javascript } from "./javascript";
import { react } from "./react";
import { nextjs } from "./nextjs";

// ترتيب المسارات في الموقع. لإضافة مسار جديد: اعمل ملف جديد وضيفه هنا.
export const tracks = [html, css, javascript, react, nextjs];

export function getTrack(slug) {
  return tracks.find((t) => t.slug === slug);
}

export function getLesson(trackSlug, lessonSlug) {
  const track = getTrack(trackSlug);
  if (!track) return {};
  const index = track.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return { track };
  return {
    track,
    lesson: track.lessons[index],
    prev: track.lessons[index - 1] || null,
    next: track.lessons[index + 1] || null,
  };
}

export const allLessonKeys = tracks.flatMap((t) =>
  t.lessons.map((l) => `${t.slug}/${l.slug}`)
);
