function EraCard({ era, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border bg-card p-2 text-left ${
        active ? "border-text" : "border-line"
      }`}
    >
      <div
        className="h-28 overflow-hidden rounded-xl md:h-40"
        style={{ backgroundColor: era.color }}
      >
        <img src={era.image} alt={era.name} className="h-full w-full object-cover" />
      </div>
      <h3 className="mt-3 px-1 font-serif text-sm font-bold">{era.name}</h3>
      <p className="px-1 pb-1 text-xs text-muted">Draw in this era</p>
    </button>
  );
}

export default EraCard;