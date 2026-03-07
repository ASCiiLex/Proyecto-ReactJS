export default function CatControls({
  category,
  setCategory,
  breed,
  setBreed,
  breedQuery,
  setBreedQuery,
  filteredBreeds,
  setFilteredBreeds,
  loadCats,
  clearCatsAndFilters,
}) {
  const handleSelectBreed = (b) => {
    setBreed(b.id);
    setBreedQuery(b.name);
    setFilteredBreeds([]); // ocultar sugerencias al seleccionar
    loadCats(true);
  };

  return (
    <div id="cat-controls" className="cat-controls">
      {/* Categorías */}
      <label className="cat-control-item">
        <span>Categoría:</span>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            loadCats(true);
          }}
        >
          <option value="">Todas</option>
          <option value="1">Hats</option>
          <option value="2">Space</option>
          <option value="3">Funny</option>
          <option value="4">Sunglasses</option>
          <option value="5">Boxes</option>
        </select>
      </label>

      {/* Buscador de razas */}
      <div className="cat-control-item breed-search">
        <span>Raza:</span>
        <input
          type="text"
          placeholder="Buscar raza..."
          value={breedQuery}
          onChange={(e) => {
            setBreedQuery(e.target.value);
          }}
        />

        {filteredBreeds.length > 0 && (
          <ul className="breed-suggestions">
            {filteredBreeds.map((b) => (
              <li key={b.id} onClick={() => handleSelectBreed(b)}>
                {b.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Botones */}
      <button onClick={() => loadCats(true)}>Cargar nuevos gatos</button>
      <button onClick={() => loadCats(false)}>Cargar más gatos</button>
      <button onClick={clearCatsAndFilters}>Resetear lista</button>
    </div>
  );
}