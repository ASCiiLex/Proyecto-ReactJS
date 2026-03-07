import { useState, useEffect } from "react";

export default function RMControls({
  search,
  setSearch,
  setPage,
  searchHistory,
  clearSearchHistory,
}) {
  const [input, setInput] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [input, setSearch, setPage]);

  const applyHistoryTerm = (term) => {
    setInput(term);
    setSearch(term);
    setPage(1);
  };

  return (
    <div id="rm-controls" className="rm-controls">
      <div className="rm-search-block">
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

      {searchHistory.length > 0 && (
        <div className="rm-history">
          <span>Historial:</span>
          <div className="rm-history-list">
            {searchHistory.map((term, idx) => (
              <button
                key={`${term}-${idx}`}
                className="rm-history-item"
                onClick={() => applyHistoryTerm(term)}
              >
                {term}
              </button>
            ))}
          </div>
          <button className="rm-history-clear" onClick={clearSearchHistory}>
            Limpiar historial
          </button>
        </div>
      )}
    </div>
  );
}