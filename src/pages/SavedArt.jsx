import { Download, Trash2 } from "lucide-react";
import ShareButtons from "../components/ShareButtons";

function SavedArt({ savedArt, setSavedArt, setPage }) {
  function deleteArt(id) {
    setSavedArt(savedArt.filter((art) => art.id !== id));
  }

  return (
    <div className="mx-auto max-w-5xl px-6 pb-32 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-muted">YOUR WORK</p>
          <h2 className="mt-2 font-serif text-5xl font-bold">
            Saved <span className="italic text-muted">art</span>
          </h2>
        </div>
        <ShareButtons />
      </div>

      {savedArt.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-card p-16 text-center">
          <p className="font-serif text-xl font-bold">No artwork yet</p>
          <p className="text-sm text-muted">Draw something and press Save artwork to see it here.</p>
          <button
            onClick={() => setPage("studio")}
            className="rounded-full bg-text px-6 py-3 text-sm font-bold text-bg"
          >
            Start drawing
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedArt.map((art) => (
            <div key={art.id} className="overflow-hidden rounded-2xl border border-line bg-card">
              <img src={art.image} alt="saved art" className="w-full bg-white" />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-serif text-sm font-bold">{art.era}</p>
                  <p className="text-xs text-muted">{new Date(art.id).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={art.image}
                    download={"era-canvas-" + art.id + ".png"}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line"
                  >
                    <Download size={14} />
                  </a>
                  <button
                    onClick={() => deleteArt(art.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedArt;
