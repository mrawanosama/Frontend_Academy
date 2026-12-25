import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrack } from "@/data";
import TrackProgress from "@/components/TrackProgress";

export async function generateMetadata({ params }) {
  const { track } = await params;
  const t = getTrack(track);
  return { title: t ? `${t.title} | أكاديمية الفرونت إند` : "غير موجود" };
}

export default async function TrackPage({ params }) {
  const { track: slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  return (
    <div>
      <div className="track-hero" style={{ "--accent": track.color }}>
        <div className="track-icon big">{track.icon}</div>
        <div>
          <h1>{track.title}</h1>
          <p className="lead">{track.description}</p>
        </div>
      </div>
      <TrackProgress items={track.lessons.map((l) => `${track.slug}/${l.slug}`)} />

      <ol className="lesson-list">
        {track.lessons.map((l, i) => (
          <li key={l.slug}>
            <Link href={`/learn/${track.slug}/${l.slug}`} className="lesson-item">
              <span className="num">{i + 1}</span>
              <div>
                <h3>{l.title}</h3>
                <p>{l.summary}</p>
              </div>
              <span className="small muted">{l.minutes} د</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
