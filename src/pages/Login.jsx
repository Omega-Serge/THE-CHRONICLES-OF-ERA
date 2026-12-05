import { useState } from "react";
import { ChevronRight, Sparkles } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";
import { loginImage } from "../data/images";
import { eras } from "../data/eras";

function Login({ dark, setDark, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    onLogin(email.split("@")[0]);
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <div className="relative m-4 flex min-h-80 flex-1 flex-col justify-end overflow-hidden rounded-xl border border-line bg-card p-8 md:m-6">
        <img
        src={loginImage}
        alt="login"
        className="absolute left-1/2 top-[40%] h-[450px] w-[900px] -translate-x-1/2 -translate-y-1/2 object-cover"
        />
        <div className="relative">
          <p className="text-xs font-bold tracking-widest text-muted">DRAWING · LISTEN · FEEL</p>
          <h2 className="mt-3 font-serif text-5xl font-bold">
            Realm of Arts <span className="italic">and Craft</span>
          </h2>
          <p className="mt-3 text-sm text-muted">Drawing, listening, and feeling—one era at a time.</p>
          <div className="mt-6 flex gap-3">
            {eras.map((era) => (
              <span
                key={era.id}
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: era.accent }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center p-8">
        <div className="absolute right-6 top-6">
          <ThemeToggle dark={dark} setDark={setDark} />
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md">
          <p className="mb-6 flex items-center gap-2 text-sm font-bold tracking-widest">
            <Sparkles size={16} /> ERA <span className="font-serif text-lg italic">Canvas</span>
          </p>
          <p className="text-xs font-bold tracking-widest text-muted">WELCOME TO THE REALM</p>
          <h2 className="mt-2 font-serif text-5xl font-bold">
            Make something <span className="italic">beautiful.</span>
          </h2>
          <p className="mt-3 text-sm text-muted">Sign in to keep your art and favorite eras close.</p>

          <label className="mt-8 block text-xs font-bold tracking-widest text-muted">EMAIL ADDRESS</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-4 text-sm outline-none"
          />

          <label className="mt-4 block text-xs font-bold tracking-widest text-muted">PASSWORD</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-4 text-sm outline-none"
          />

          {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-text px-4 py-4 text-sm font-bold text-bg"
          >
            Enter the studio <ChevronRight size={16} />
          </button>

          <button
            type="button"
            onClick={() => onLogin("Guest Artist")}
            className="mt-4 w-full text-center text-xs text-muted"
          >
            Continue as a guest
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
