import { ChevronLeft } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { logo } from "../data/images";

function Navbar({ title, dark, setDark, onBack, children }) {
  return (
    <header className="flex items-center justify-between border-b border-line px-6 py-4 md:px-24">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line"
        >
          <ChevronLeft size={18} />
        </button>
        <img src={logo} alt="logo" className="h-10 w-10 rounded-full object-cover" />
        <h1 className="text-sm font-bold tracking-widest">
          ERA <span className="font-serif text-lg font-medium italic tracking-normal">Canvas</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden font-serif text-sm italic text-muted md:block">{title}</span>
        {children}
        <ThemeToggle dark={dark} setDark={setDark} />
      </div>
    </header>
  );
}

export default Navbar;
