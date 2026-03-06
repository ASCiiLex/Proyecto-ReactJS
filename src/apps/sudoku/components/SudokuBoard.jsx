import SudokuCell from "./SudokuCell";

export default function SudokuBoard({ board, updateCell }) {
  return (
    <div id="sudoku-board" className="sdk-board">
      {board.map((row, r) =>
        row.map((value, c) => {
          const bold = value !== "" && typeof value === "number";
          const error = false; // opcional si quieres marcar errores visuales

          const classes = [];
          if ((c + 1) % 3 === 0 && c !== 8) classes.push("sdk-block-border");
          if ((r + 1) % 3 === 0 && r !== 8) classes.push("sdk-row-border");

          return (
            <div key={`${r}-${c}`} className={classes.join(" ")}>
              <SudokuCell
                value={value}
                bold={bold}
                error={error}
                onChange={(val) => updateCell(r, c, val)}
              />
            </div>
          );
        })
      )}
    </div>
  );
}