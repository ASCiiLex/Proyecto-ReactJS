import { useMinesweeper } from "../hooks/useMinesweeper";
import BMControls from "../components/BMControls";
import BMBoard from "../components/BMBoard";
import BMTimer from "../components/BMTimer";
import BMStatus from "../components/BMStatus";
import "../../../assets/buscaminas.css";

export default function BuscaminasApp() {
  const {
    size, setSize,
    mines, setMines,
    board,
    gameOver,
    message,
    time,
    startGame,
    revealCell,
    toggleFlag
  } = useMinesweeper();

  return (
    <section>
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
    </section>
  );
}