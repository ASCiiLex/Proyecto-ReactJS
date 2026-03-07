import SudokuCell from "./SudokuCell";

export default function SudokuBoard({
  board,
  updateCell,
  errorCells = [],
  givenCells,
}) {
  return (
    <div id="sudoku-board" className="sdk-board">
      {board.map((row, r) =>
        row.map((value, c) => {
          const isError = errorCells.some(([er, ec]) => er === r && ec === c);
          const isGiven = givenCells && givenCells[r] && givenCells[r][c];
          const isUserValue = !isGiven && value !== "";

          // Bordes gruesos 3×3 aplicados a la celda
          const borders = {
            right: (c + 1) % 3 === 0 && c !== 8,
            bottom: (r + 1) % 3 === 0 && r !== 8,
          };

          return (
            <SudokuCell
              key={`${r}-${c}`}
              value={value}
              bold={isUserValue}
              error={isError}
              readOnly={!!isGiven}
              borders={borders}
              onChange={(val) => updateCell(r, c, val)}
            />
          );
        })
      )}
    </div>
  );
}