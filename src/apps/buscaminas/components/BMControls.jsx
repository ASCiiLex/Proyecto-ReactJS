export default function BMControls({ size, setSize, mines, setMines, startGame }) {
  return (
    <div className="bm-controls">
      <label>
        Tamaño:
        <input type="number" value={size} onChange={(e) => setSize(parseInt(e.target.value))} />
      </label>

      <label>
        Minas:
        <input type="number" value={mines} onChange={(e) => setMines(parseInt(e.target.value))} />
      </label>

      <button onClick={startGame}>Iniciar</button>
    </div>
  );
}