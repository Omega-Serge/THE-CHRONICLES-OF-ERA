import EraCard from "../components/EraCard";
import { eras } from "../data/eras";

function Eras({ era, setEra, setPage }) {
  function pickEra(item) {
    setEra(item);
    setPage("studio");
  }

  return (
    <div className="mx-auto max-w-5xl px-6 pb-32 pt-12">
      <p className="text-xs font-bold tracking-widest text-muted">CHOOSE YOUR SOUNDTRACK</p>
      <h2 className="mt-2 font-serif text-5xl font-bold">
        Every era is a <span className="italic text-muted">color.</span>
      </h2>
      <p className="mt-2 text-sm text-muted">
        Pick one to transform your canvas and Apple Music player.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {eras.map((item) => (
          <EraCard
            key={item.id}
            era={item}
            active={era.id === item.id}
            onClick={() => pickEra(item)}
          />
        ))}
      </div>
    </div>
  );
}

export default Eras;
