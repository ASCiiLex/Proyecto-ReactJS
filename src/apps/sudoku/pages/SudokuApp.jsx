import "../../../assets/sudoku.css";
import { useSudoku } from "../hooks/useSudoku";
import SudokuBoard from "../components/SudokuBoard";
import SudokuControls from "../components/SudokuControls";
import SudokuMessage from "../components/SudokuMessage";

export default function SudokuApp() {
  const { board, message, updateCell, clearBoard, solve } = useSudoku();

  return (
    <section className="sudoku-app">
      <h2>Sudoku Solver</h2>

      <SudokuBoard board={board} updateCell={updateCell} />

      <div className="sudoku-buttons">
        <SudokuControls solve={solve} clearBoard={clearBoard} />
      </div>

      <SudokuMessage message={message} />
    </section>
  );
}