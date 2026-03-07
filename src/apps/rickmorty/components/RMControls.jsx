import { useState, useEffect } from "react";

export default function RMControls({
  search,
  setSearch,
  status,
  setStatus,
  species,
  setSpecies,
  type,
  setType,
  gender,
  setGender,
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
  }, [input]);

  const applyHistoryTerm = (term) => {
    setInput(term);
    setSearch(term);
    setPage(1);
  };

  return (
    <div id="rm-controls" className="rm-controls">

      {/* Búsqueda por nombre */}
      <div className="rm-search-block">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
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

      {/* Filtros avanzados */}
      <div className="rm-advanced-filters">

        <label>
          Estado:
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Todos</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>

        <label>
          Especie:
          <input
            type="text"
            placeholder="Human, Alien..."
            value={species}
            onChange={(e) => {
              setSpecies(e.target.value);
              setPage(1);
            }}
          />
        </label>

        <label>
          Tipo:
          <input
            type="text"
            placeholder="Parasite, Robot..."
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
          />
        </label>

        <label>
          Género:
          <select
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Todos</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </label>
      </div>

      {/* Historial */}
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