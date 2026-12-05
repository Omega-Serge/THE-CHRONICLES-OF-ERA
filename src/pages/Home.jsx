import { ChevronRight, Pencil, Music, Image } from "lucide-react";
import { homeImage } from "../data/images";
import { eras } from "../data/eras";

function Home({ setPage, setEra }) {
  const quickLinks = [
    { title: "Draw", text: "Start a new canvas", icon: Pencil, page: "studio" },
    { title: "Listen", text: "Pick your soundtrack", icon: Music, page: "listen" },
    { title: "Explore eras", text: "Find a new aesthetic", icon: Image, page: "eras" },
  ];

  function pickEra(era) {
    setEra(era);
    setPage("studio");
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 pt-10">
      <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-card p-10 md:flex-row md:p-16">
        <div>
          <p className="text-xs font-bold tracking-widest text-muted">WELCOME BACK, CREATIVE</p>
          <h2 className="mt-3 font-serif text-5xl font-bold">
            What will you <span className="italic text-muted">make today?</span>
          </h2>
          <p className="mt-4 text-sm text-muted">
            Put on an era and let your imagination take the stage.
          </p>
          <button
            onClick={() => setPage("studio")}
            className="mt-8 flex items-center gap-2 rounded-full bg-text px-6 py-4 text-sm font-bold text-bg"
          >
            Start creating <ChevronRight size={16} />
          </button>
        </div>

        <img
          src={homeImage}
          alt="home"
          className="h-64 w-64 rounded-full border border-line object-cover"
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {quickLinks.map(({ title, text, icon: Icon, page }) => (
          <button
            key={title}
            onClick={() => setPage(page)}
            className="flex items-center justify-between rounded-2xl border border-line bg-card p-6 text-left"
          >
            <div className="flex items-center gap-4">
              <Icon size={22} />
              <div>
                <h3 className="font-serif font-bold">{title}</h3>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>

      <div className="mt-6 flex gap-4 overflow-x-auto rounded-2xl border border-line bg-card p-6">
        {eras.map((era) => (
          <button
            key={era.id}
            onClick={() => pickEra(era)}
            className="flex min-w-20 flex-col items-center gap-2"
          >
            <img src={era.image} alt={era.name} className="h-10 w-10 object-contain" />
            <span className="text-center text-[10px] text-muted">{era.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
