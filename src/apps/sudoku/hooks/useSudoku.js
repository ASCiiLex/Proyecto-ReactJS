import { useEffect, useState } from "react";
import { solveSudoku, isValid, generatePuzzle } from "../logic/sudoku";

const LS_KEY = "sudoku_best_times";

export function useSudoku() {
  const emptyBoard = () =>
    Array.from({ length: 9 }, () => Array(9).fill(""));

  const emptyBoolGrid = () =>
    Array.from({ length: 9 }, () => Array(9).fill(false));

  const [board, setBoard] = useState(emptyBoard());
  const [puzzle, setPuzzle] = useState(emptyBoard());
  const [givenCells, setGivenCells] = useState(emptyBoolGrid());
  const [message, setMessage] = useState("");
  const [errorCells, setErrorCells] = useState([]);

  const [mode, setMode] = useState("solver"); // "solver" | "juego"
  const [difficulty, setDifficulty] = useState("media");

  const [time, setTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const [bestTimes, setBestTimes] = useState({});

  // Cargar mejores tiempos
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) setBestTimes(JSON.parse(stored));
    } catch {}
  }, []);

  const saveBestTimes = (updated) => {
    setBestTimes(updated);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(updated));
    } catch {}
  };

  // Temporizador (solo juego)
  useEffect(() => {
    if (!timerActive) return;
    const id = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [timerActive]);

  const findConflicts = (b) => {
    const conflicts = [];

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = b[r][c];
        if (val === "") continue;

        b[r][c] = "";
        const valid = isValid(b, val, r, c);
        b[r][c] = val;

        if (!valid) conflicts.push([r, c]);
      }
    }

    return conflicts;
  };

  const updateCell = (r, c, value) => {
    if (mode === "juego" && givenCells[r][c]) return;

    const newBoard = structuredClone(board);

    if (value === "" || /^[1-9]$/.test(value)) {
      newBoard[r][c] = value === "" ? "" : parseInt(value);

      const conflicts = findConflicts(newBoard);
      setErrorCells(conflicts);
      setBoard(newBoard);

      if (conflicts.length > 0) {
        setMessage("Hay errores en el Sudoku.");
      } else {
        setMessage("");
        if (mode === "juego") checkWin(newBoard);
      }
    } else {
      setMessage("Solo se permiten números del 1 al 9.");
    }
  };

  const clearBoard = () => {
    if (mode === "solver") {
      setBoard(emptyBoard());
      setMessage("");
      setErrorCells([]);
    } else {
      const newBoard = structuredClone(board);
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (!givenCells[r][c]) {
            newBoard[r][c] = "";
          }
        }
      }
      setBoard(newBoard);
      setErrorCells([]);
      setMessage("Se han borrado los números introducidos por el usuario.");
      // El reloj NO se detiene
    }
  };

  const generate = () => {
    if (mode !== "juego") return;

    const { puzzle: pz } = generatePuzzle(difficulty);
    const given = emptyBoolGrid();

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        given[r][c] = pz[r][c] !== "";
      }
    }

    setPuzzle(pz);
    setBoard(pz);
    setGivenCells(given);
    setMessage("Tablero generado. Pulsa 'Iniciar' para comenzar.");
    setErrorCells([]);
    setTime(0);
    setTimerActive(false);
    setGameStarted(false);
    setGameFinished(false);
  };

  const startGame = () => {
    if (mode !== "juego") return;
    if (gameStarted) return;

    const hasPuzzle = puzzle.some((row) => row.some((v) => v !== ""));
    if (!hasPuzzle) {
      setMessage("Genera un tablero antes de iniciar la partida.");
      return;
    }

    setTime(0);
    setTimerActive(true);
    setGameStarted(true);
    setGameFinished(false);
    setMessage("Partida en curso...");
  };

  const validateSudokuRules = () => errorCells.length === 0;

  const solve = () => {
    setMessage("");

    const newBoard = structuredClone(board);

    if (!validateSudokuRules()) {
      setMessage("Hay errores en el Sudoku. Revisa las celdas.");
      return;
    }

    if (solveSudoku(newBoard)) {
      setBoard(newBoard);
      setErrorCells([]);
      if (mode === "juego") {
        setMessage("Sudoku resuelto correctamente (no se registra tiempo).");
        setTimerActive(false);
        setGameFinished(true);
      } else {
        setMessage("Sudoku resuelto correctamente.");
      }
    } else {
      setMessage("No tiene solución.");
    }
  };

  const checkWin = (b) => {
    const allFilled = b.every((row) => row.every((v) => v !== ""));
    if (!allFilled) return;

    const conflicts = findConflicts(b);
    if (conflicts.length > 0) return;

    setTimerActive(false);
    setGameFinished(true);
    setMessage(`¡Sudoku completado! Tiempo: ${time}s`);

    const key = difficulty;
    setBestTimes((prev) => {
      const current = prev[key];
      if (!current || time < current.time) {
        const updated = {
          ...prev,
          [key]: { time, difficulty: key },
        };
        saveBestTimes(updated);
        return updated;
      }
      return prev;
    });
  };

  const clearBestTimes = () => {
    setBestTimes({});
    try {
      localStorage.removeItem(LS_KEY);
    } catch {}
  };

  const changeMode = (newMode) => {
    if (newMode === mode) return;
    setMode(newMode);
    setMessage("");
    setErrorCells([]);
    setTime(0);
    setTimerActive(false);
    setGameStarted(false);
    setGameFinished(false);
    setBoard(emptyBoard());
    setPuzzle(emptyBoard());
    setGivenCells(emptyBoolGrid());
  };

  return {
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
  };
}