import { useState, useEffect } from "react";

export default function RMControls({ search, setSearch, setPage }) {
  const [input, setInput] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div id="rm-controls" className="rm-controls">
      <input
        type="text"
        placeholder="Buscar personaje..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setInput("");
            setSearch("");
            setPage(1);
          }
        }}
      />

      <button
        onClick={() => {
          setSearch(input);
          setPage(1);
        }}
      >
        Buscar
      </button>
    </div>
  );
}