import { Sparkles } from "lucide-react";

function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-bold"
    >
      <Sparkles size={14} />
      {dark ? "Light" : "Dark"}
    </button>
  );
}

export default ThemeToggle;
