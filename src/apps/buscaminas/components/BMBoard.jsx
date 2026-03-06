import BMCell from "./BMCell";

export default function BMBoard({ board, revealCell, toggleFlag }) {
  const size = board.length;

  return (
    <div
      id="buscaminas-board"
      className="bm-board"
      style={{ gridTemplateColumns: `repeat(${size}, 32px)` }}
    >
      {board.map((row, x) =>
        row.map((cell, y) => (
          <BMCell
            key={`${x}-${y}`}
            cell={cell}
            onLeftClick={() => revealCell(x, y)}
            onRightClick={() => toggleFlag(x, y)}
          />
        ))
      )}
    </div>
  );
}