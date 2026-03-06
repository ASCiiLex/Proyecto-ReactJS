export default function SudokuControls({ solve, clearBoard }) {
  return (
    <div className="sdk-controls">
      <button id="sdk-solve" onClick={solve}>Resolver</button>
      <button id="sdk-clear" onClick={clearBoard}>Limpiar</button>
    </div>
  );
}