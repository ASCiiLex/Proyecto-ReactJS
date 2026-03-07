import "../../../assets/sudoku.css";
import { useSudoku } from "../hooks/useSudoku";
import SudokuBoard from "../components/SudokuBoard";
import SudokuControls from "../components/SudokuControls";
import SudokuMessage from "../components/SudokuMessage";

export default function SudokuApp() {
  const {
    board,
    message,
    errorCells,
    givenCells,
    mode,
    changeMode,
    difficulty,
    setDifficulty,
    time,
    bestTimes,
    clearBestTimes,
    generate,
    startGame,
    updateCell,
    clearBoard,
    solve,
  } = useSudoku();

  const bestEntries = Object.entries(bestTimes);
  const isGame = mode === "juego";

  return (
    <section className="sudoku-app">
      <h2>Sudoku Solver</h2>

      <SudokuControls
        mode={mode}
        changeMode={changeMode}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        generate={generate}
        startGame={startGame}
        solve={solve}
        clearBoard={clearBoard}
      />

      {isGame && <p className="sdk-timer">Tiempo: {time}s</p>}

      <SudokuBoard
        board={board}
        updateCell={updateCell}
        errorCells={errorCells}
        givenCells={givenCells}
      />

      <SudokuMessage message={message} />

      {isGame && bestEntries.length > 0 && (
        <div className="sdk-best-times">
          <h3>Mejores tiempos</h3>
          <table>
            <thead>
              <tr>
                <th>Dificultad</th>
                <th>Tiempo (s)</th>
              </tr>
            </thead>
            <tbody>
              {bestEntries.map(([key, record]) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{record.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn" onClick={clearBestTimes}>
            Limpiar tabla
          </button>
        </div>
      )}
    </section>
  );
}