import { ChevronRight, Pencil, Sparkles, Sun, Download } from "lucide-react";

function Draw({ setPage }) {
  const options = [
    { label: "OPEN CANVAS", title: "Drawing tools", text: "Brushes, colors, eraser and more", icon: Pencil, page: "studio" },
    { label: "EXPLORE", title: "Taylor Swift eras", text: "Choose a palette and a mood", icon: Sparkles, page: "eras" },
    { label: "PERSONALIZE", title: "Themes & aesthetics", text: "Transform your creative space", icon: Sun, page: "settings" },
    { label: "YOUR WORK", title: "Saved art", text: "Return to your latest creations", icon: Download, page: "saved" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 pb-32 pt-12">
      <p className="text-xs font-bold tracking-widest text-muted">CREATIVE STUDIO</p>
      <h2 className="mt-2 font-serif text-5xl font-bold">
        Ready to <span className="italic text-muted">draw?</span>
      </h2>
      <p className="mt-2 text-sm text-muted">Choose where your next idea begins.</p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {options.map(({ label, title, text, icon: Icon, page }) => (
          <button
            key={title}
            onClick={() => setPage(page)}
            className="flex items-center justify-between rounded-3xl border border-line bg-card p-8 text-left"
          >
            <div className="flex items-center gap-5">
              <Icon size={26} />
              <div>
                <p className="text-[10px] font-bold tracking-widest text-muted">{label}</p>
                <h3 className="font-serif text-xl font-bold">{title}</h3>
                <p className="text-xs text-muted">{text}</p>
              </div>
            </div>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Draw;
