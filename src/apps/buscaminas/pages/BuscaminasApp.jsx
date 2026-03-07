import { useMinesweeper } from "../hooks/useMinesweeper";
import BMControls from "../components/BMControls";
import BMBoard from "../components/BMBoard";
import BMTimer from "../components/BMTimer";
import BMStatus from "../components/BMStatus";
import "../../../assets/buscaminas.css";

export default function BuscaminasApp() {
  const {
    size,
    setSize,
    mines,
    setMines,
    board,
    gameOver,
    message,
    time,
    bestTimes,
    clearBestTimes,
    startGame,
    revealCell,
    toggleFlag,
  } = useMinesweeper();

  const bestEntries = Object.entries(bestTimes);

  return (
    <section className="buscaminas-app">
      <h2>Buscaminas</h2>

      <BMControls
        size={size}
        setSize={setSize}
        mines={mines}
        setMines={setMines}
        startGame={startGame}
      />

      <BMTimer time={time} />
      <BMStatus message={message} />

      <BMBoard
        board={board}
        revealCell={revealCell}
        toggleFlag={toggleFlag}
      />

      {bestEntries.length > 0 && (
        <div className="bm-best-times">
          <h3>Mejores tiempos</h3>
          <table>
            <thead>
              <tr>
                <th>Tamaño</th>
                <th>Minas</th>
                <th>Tiempo (s)</th>
              </tr>
            </thead>
            <tbody>
              {bestEntries.map(([key, record]) => (
                <tr key={key}>
                  <td>{record.size}x{record.size}</td>
                  <td>{record.mines}</td>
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