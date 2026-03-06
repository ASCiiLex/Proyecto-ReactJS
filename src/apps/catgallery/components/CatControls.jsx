export default function CatControls({ category, setCategory, loadCats }) {
  return (
    <div id="cat-controls" className="cat-controls">
      <label>
        Categoría:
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

      <button onClick={() => loadCats(true)}>Cargar nuevos gatos</button>
      <button onClick={() => loadCats(false)}>Cargar más gatos</button>
    </div>
  );
}