import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Draw from "./pages/Draw";
import Eras from "./pages/Eras";
import Listen from "./pages/Listen";
import EraDetail from "./pages/EraDetail";
import Studio from "./pages/Studio";
import SavedArt from "./pages/SavedArt";
import Settings from "./pages/Settings";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import { eras } from "./data/eras";

const titles = {
  home: "Drawing · Listen · Feel",
  draw: "Choose a path",
  eras: "Taylor Swift eras",
  listen: "Listen",
  saved: "Saved art",
  settings: "Settings",
};

function App() {
  const [page, setPage] = useState("login");
  const [dark, setDark] = useState(true);
  const [user, setUser] = useState("Guest Artist");
  const [era, setEra] = useState(eras[11]);
  const [savedArt, setSavedArt] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedArt")) || [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    try {
      localStorage.setItem("savedArt", JSON.stringify(savedArt));
    } catch (error) {
      return;
    }
  }, [savedArt]);

  function handleLogin(name) {
    setUser(name);
    setPage("home");
  }

  if (page === "login") {
    return <Login dark={dark} setDark={setDark} onLogin={handleLogin} />;
  }

  if (page === "era") {
    return <EraDetail era={era} setPage={setPage} />;
  }

  if (page === "studio") {
    return (
      <Studio
        era={era}
        setEra={setEra}
        dark={dark}
        setDark={setDark}
        setPage={setPage}
        savedArt={savedArt}
        setSavedArt={setSavedArt}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar
        title={titles[page]}
        dark={dark}
        setDark={setDark}
        onBack={() => setPage(page === "home" ? "login" : "home")}
      />

      {page === "home" && <Home setPage={setPage} setEra={setEra} />}
      {page === "draw" && <Draw setPage={setPage} />}
      {page === "eras" && <Eras era={era} setEra={setEra} setPage={setPage} />}
      {page === "listen" && <Listen era={era} setEra={setEra} setPage={setPage} />}
      {page === "saved" && (
        <SavedArt savedArt={savedArt} setSavedArt={setSavedArt} setPage={setPage} />
      )}
      {page === "settings" && (
        <Settings
          user={user}
          setUser={setUser}
          dark={dark}
          setDark={setDark}
          onSignOut={() => setPage("login")}
        />
      )}

      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}

export default App;