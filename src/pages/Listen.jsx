import { ExternalLink, Pencil } from "lucide-react";
import EraCard from "../components/EraCard";
import { eras } from "../data/eras";

const artistEmbed = "https://embed.music.apple.com/us/artist/taylor-swift/159260351";

function Listen({ era, setEra, setPage }) {
  const searchLink =
    "https://music.apple.com/us/search?term=" + encodeURIComponent("Taylor Swift " + era.name);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-32 pt-12">
      <p className="text-xs font-bold tracking-widest text-muted">LISTEN</p>
      <h2 className="mt-2 font-serif text-5xl font-bold">
        Taylor Swift on <span className="italic text-muted">Apple Music</span>
      </h2>
      <p className="mt-2 text-sm text-muted">Pick an era below, then press play.</p>

      <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-card">
        <iframe
          title="Taylor Swift on Apple Music"
          src={artistEmbed}
          width="100%"
          height="450"
          allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
          className="block border-0"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-5">
        <div className="flex items-center gap-4">
          <img src={era.image} alt={era.name} className="h-14 w-14 rounded-lg object-cover" />
          <div>
            <p className="text-[10px] font-bold tracking-widest text-muted">SELECTED ERA</p>
            <h3 className="font-serif text-lg font-bold">{era.name}</h3>
          </div>
        </div>
        <div className="flex gap-3">
          <a
            href={searchLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-bold"
          >
            <ExternalLink size={14} />
            Open in Apple Music
          </a>
          <button
            onClick={() => setPage("studio")}
            className="flex items-center gap-2 rounded-full bg-text px-4 py-2 text-xs font-bold text-bg"
          >
            <Pencil size={14} />
            Draw in this era
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {eras.map((item) => (
          <EraCard
            key={item.id}
            era={item}
            active={era.id === item.id}
            onClick={() => {
                setEra(item);
                setPage("era");
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Listen;