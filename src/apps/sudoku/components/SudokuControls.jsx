export default function SudokuControls({
  mode,
  changeMode,
  difficulty,
  setDifficulty,
  generate,
  startGame,
  solve,
  clearBoard,
}) {
  const isGame = mode === "juego";

  return (
    <div className="sdk-controls">
      {/* Botones de modo (grandes) */}
      <div className="sdk-mode-toggle">
        <span>Modo:</span>

        <button
          type="button"
          className={mode === "solver" ? "sdk-mode-btn active" : "sdk-mode-btn"}
          onClick={() => changeMode("solver")}
        >
          Solver
        </button>

        <button
          type="button"
          className={mode === "juego" ? "sdk-mode-btn active" : "sdk-mode-btn"}
          onClick={() => changeMode("juego")}
        >
          Juego
        </button>
      </div>

      {/* Controles solo visibles en modo Juego */}
      {isGame && (
        <>
          <label className="sdk-difficulty">
            Dificultad:
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="facil">Fácil</option>
              <option value="media">Media</option>
              <option value="dificil">Difícil</option>
            </select>
          </label>

          <button type="button" onClick={generate}>
            Generar
          </button>

          <button type="button" onClick={startGame}>
            Iniciar
          </button>
        </>
      )}

      {/* Botones comunes */}
      <button type="button" onClick={solve}>
        Resolver
      </button>

      <button type="button" onClick={clearBoard}>
        Limpiar
      </button>
    </div>
  );
}