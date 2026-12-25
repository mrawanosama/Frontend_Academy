import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { getTrack, tracks } from "@/data";

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export default async function TrackLayout({ children, params }) {
  const { track: trackSlug } = await params;
  const track = getTrack(trackSlug);
  if (!track) notFound();

  // نبعت للـ Client Component بيانات بسيطة بس
  const lessons = track.lessons.map((l) => ({ slug: l.slug, title: l.title }));
  const meta = { slug: track.slug, title: track.title, icon: track.icon };

  return (
    <div className="container learn-layout">
      <Sidebar track={meta} lessons={lessons} />
      <div className="learn-main">{children}</div>
    </div>
  );
}
