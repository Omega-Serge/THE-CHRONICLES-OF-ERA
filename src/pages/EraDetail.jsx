import { ChevronLeft, ExternalLink, Pencil } from "lucide-react";
import { tracks } from "../data/tracks";

function EraDetail({ era, setPage }) {
  const songs = tracks[era.id];
  const textColor = era.id === 6 ? "#f5efe6" : "#1a1714";
  const searchLink =
    "https://music.apple.com/us/search?term=" + encodeURIComponent("Taylor Swift " + era.name);

  return (
    <div className="min-h-screen px-6 py-8" style={{ backgroundColor: era.color, color: textColor }}>
      <div className="mx-auto max-w-3xl">
        <button onClick={() => setPage("listen")} className="flex items-center gap-2 text-sm font-bold">
          <ChevronLeft size={18} />
          Back
        </button>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <img src={era.image} alt={era.name} className="h-40 w-40 rounded-2xl object-cover" />
          <div>
            <p className="text-xs font-bold tracking-widest opacity-70">ERA</p>
            <h2 className="font-serif text-4xl font-bold">{era.name}</h2>
            <p className="mt-1 text-sm opacity-70">Taylor Swift · {songs.length} songs</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href={searchLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-current px-4 py-2 text-xs font-bold"
          >
            <ExternalLink size={14} />
            Open in Apple Music
          </a>
          <button
            onClick={() => setPage("studio")}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold"
            style={{ backgroundColor: textColor, color: era.color }}
          >
            <Pencil size={14} />
            Draw in this era
          </button>
        </div>

        <ol className="mt-8">
          {songs.map((song, index) => (
            <li key={song} className="flex gap-4 border-b border-current/20 py-4">
              <span className="w-6 text-sm opacity-60">{index + 1}</span>
              <span className="font-serif text-lg font-bold">{song}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default EraDetail;