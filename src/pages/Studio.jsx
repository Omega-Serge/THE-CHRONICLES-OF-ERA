import { useEffect, useRef, useState } from "react";
import { Pencil, Eraser, Undo2, Trash2, Download, Play, Pause, Heart } from "lucide-react";
import Navbar from "../components/Navbar";
import ShareButtons from "../components/ShareButtons";
import { eras, brushColors } from "../data/eras";

function Studio({ era, setEra, dark, setDark, setPage, savedArt, setSavedArt }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const history = useRef([]);

  const [tool, setTool] = useState("brush");
  const [color, setColor] = useState(brushColors[0]);
  const [size, setSize] = useState(7);
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    clearCanvas();
  }, []);

  function clearCanvas() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function getPosition(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  }

  function startDrawing(e) {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    history.current.push(canvas.toDataURL());
    drawing.current = true;
    const { x, y } = getPosition(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function draw(e) {
    if (!drawing.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPosition(e);
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function stopDrawing() {
    drawing.current = false;
  }

  function undo() {
    const last = history.current.pop();
    if (!last) return;
    const ctx = canvasRef.current.getContext("2d");
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0);
    img.src = last;
  }

  function clearAll() {
    history.current.push(canvasRef.current.toDataURL());
    clearCanvas();
  }

  function saveArtwork() {
    const newArt = {
      id: Date.now(),
      image: canvasRef.current.toDataURL("image/png"),
      era: era.name,
    };
    setSavedArt([newArt, ...savedArt]);
    setPage("saved");
  }

  const tools = [
    { name: "Brush", icon: Pencil, action: () => setTool("brush"), active: tool === "brush" },
    { name: "Eraser", icon: Eraser, action: () => setTool("eraser"), active: tool === "eraser" },
    { name: "Undo", icon: Undo2, action: undo },
    { name: "Clear", icon: Trash2, action: clearAll },
  ];

  return (
    <div className="min-h-screen">
      <Navbar
        title={"Drawing in the " + era.name + " era"}
        dark={dark}
        setDark={setDark}
        onBack={() => setPage("home")}
      >
        <ShareButtons />
        <button
          onClick={saveArtwork}
          className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-bold"
        >
          <Download size={14} />
          Save artwork
        </button>
      </Navbar>

      <div className="grid gap-6 p-6 lg:grid-cols-[240px_1fr_280px]">
        <aside>
          <p className="text-xs font-bold tracking-widest text-muted">CREATIVE STUDIO</p>
          <h2 className="mt-3 font-serif text-3xl font-bold">
            Draw what the music <span className="italic text-muted">feels</span> like.
          </h2>

          <p className="mt-8 text-xs font-bold tracking-widest text-muted">DRAWING TOOLS</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {tools.map(({ name, icon: Icon, action, active }) => (
              <button
                key={name}
                onClick={action}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs ${
                  active ? "border-text" : "border-line"
                } bg-card`}
              >
                <Icon size={14} />
                {name}
              </button>
            ))}
          </div>

          <p className="mt-8 text-xs font-bold tracking-widest text-muted">BRUSH COLOR</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {brushColors.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setColor(item);
                  setTool("brush");
                }}
                className={`h-7 w-7 rounded-full border-2 ${
                  color === item ? "border-text" : "border-transparent"
                }`}
                style={{ backgroundColor: item }}
              />
            ))}
          </div>

          <p className="mt-8 flex justify-between text-xs font-bold tracking-widest text-muted">
            BRUSH SIZE <span>{size}</span>
          </p>
          <input
            type="range"
            min="1"
            max="40"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="mt-3 w-full"
          />

          <div className="mt-8 flex items-center gap-3 rounded-xl border border-line bg-card p-3">
            <img src={era.image} alt={era.name} className="h-10 w-10 object-contain" />
            <div>
              <p className="text-[10px] text-muted">CURRENT ERA</p>
              <p className="font-serif text-sm font-bold">{era.name}</p>
            </div>
          </div>
        </aside>

        <main>
          <p className="text-xs tracking-widest text-muted">UNTITLED ARTWORK</p>
          <h3 className="mb-3 font-serif text-xl font-bold">
            Blank Space <span className="text-sm italic text-muted">— make your mark</span>
          </h3>
          <canvas
            ref={canvasRef}
            width={1000}
            height={600}
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={stopDrawing}
            onPointerLeave={stopDrawing}
            className="w-full touch-none cursor-crosshair rounded-lg bg-white"
          />
        </main>

        <aside>
          <div className="rounded-2xl p-4" style={{ backgroundColor: era.color }}>
            <div className="flex items-center gap-3">
              <img src={era.image} alt={era.name} className="h-14 w-14 rounded-lg object-cover" />
              <div className="flex-1 text-[#1a1714]">
                <p className="text-[10px] font-bold tracking-widest">NOW PLAYING</p>
                <p className="font-serif text-sm font-bold">{era.name}</p>
                <p className="text-xs">Taylor Swift</p>
              </div>
              <button
                onClick={() => setPlaying(!playing)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1714] text-white"
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-muted">THE ERAS</p>
              <h3 className="font-serif text-lg font-bold">Choose your mood</h3>
            </div>
            <button onClick={() => setLiked(!liked)}>
              <Heart size={20} fill={liked ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="mt-3 divide-y divide-line border-t border-line">
            {eras.map((item) => (
              <button
                key={item.id}
                onClick={() => setEra(item)}
                className="flex w-full items-center gap-3 px-3 py-3 text-left text-xs font-bold"
                style={
                  era.id === item.id
                    ? { backgroundColor: item.color, color: "#1a1714" }
                    : {}
                }
              >
                <img src={item.image} alt={item.name} className="h-5 w-5 object-contain" />
                {item.name}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Studio;
