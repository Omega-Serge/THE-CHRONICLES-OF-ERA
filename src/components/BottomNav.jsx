import { Home, Pencil, Sparkles, Settings } from "lucide-react";

const links = [
  { page: "home", label: "Home", icon: Home },
  { page: "draw", label: "Draw", icon: Pencil },
  { page: "eras", label: "Eras", icon: Sparkles },
  { page: "settings", label: "Settings", icon: Settings },
];

function BottomNav({ page, setPage }) {
  return (
    <nav className="fixed bottom-6 left-1/2 flex -translate-x-1/2 gap-1 rounded-full border border-line bg-card p-2">
      {links.map(({ page: name, label, icon: Icon }) => (
        <button
          key={name}
          onClick={() => setPage(name)}
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs ${
            page === name ? "bg-line font-bold" : "text-muted"
          }`}
        >
          <Icon size={16} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
