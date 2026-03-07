import { useState, useEffect, useCallback } from "react";
import { createEmptyBoard, placeMines, calculateNumbers } from "../logic/board";

const LS_KEY = "minesweeper_best_times";

export function useMinesweeper() {
  const [size, setSize] = useState(8);
  const [mines, setMines] = useState(10);
  const [board, setBoard] = useState([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");
  const [time, setTime] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const [bestTimes, setBestTimes] = useState({});

  // Cargar mejores tiempos de localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LS_KEY);
      if (stored) {
        setBestTimes(JSON.parse(stored));
      }
    } catch {
      // ignorar errores de parseo
    }
  }, []);

  // Guardar mejores tiempos en localStorage
  const saveBestTimes = (updated) => {
    setBestTimes(updated);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(updated));
    } catch {
      // ignorar
    }
  };

  // Temporizador
  useEffect(() => {
    if (!timerActive) return;
    const interval = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [timerActive]);

  const startGame = useCallback(() => {
    const newBoard = createEmptyBoard(size);
    placeMines(newBoard, mines);
    calculateNumbers(newBoard);

    setBoard(newBoard);
    setRevealedCount(0);
    setGameOver(false);
    setMessage("");
    setTime(0);
    setTimerActive(true);
  }, [size, mines]);

  const revealCell = (x, y) => {
    if (gameOver) return;

    const cell = board[x][y];
    if (cell.revealed || cell.flagged) return;

    if (cell.mine) {
      revealAllMines();
      endGame(false);
      return;
    }

    const newBoard = structuredClone(board);
    revealRecursive(newBoard, x, y);

    setBoard(newBoard);
    checkWin(newBoard);
  };

  const revealRecursive = (b, x, y) => {
    const cell = b[x][y];
    if (cell.revealed || cell.flagged) return;

    cell.revealed = true;
    setRevealedCount((c) => c + 1);

    if (cell.number > 0) return;

    const dirs = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ];

    dirs.forEach(([dx, dy]) => {
      const nx = x + dx;
      const ny = y + dy;

      if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
        if (!b[nx][ny].revealed) revealRecursive(b, nx, ny);
      }
    });
  };

  const toggleFlag = (x, y) => {
    if (gameOver) return;

    const newBoard = structuredClone(board);
    const cell = newBoard[x][y];

    if (cell.revealed) return;

    cell.flagged = !cell.flagged;
    setBoard(newBoard);
  };

  const revealAllMines = () => {
    const newBoard = structuredClone(board);
    newBoard.forEach((row) =>
      row.forEach((cell) => {
        if (cell.mine) cell.revealed = true;
      })
    );
    setBoard(newBoard);
  };

  const checkWin = (b) => {
    const totalCells = size * size;
    const safeCells = totalCells - mines;

    const revealed = b.flat().filter((c) => c.revealed && !c.mine).length;

    if (revealed === safeCells) endGame(true);
  };

  const endGame = (win) => {
    setGameOver(true);
    setTimerActive(false);
    setMessage(win ? "¡Has ganado!" : "Game Over");

    if (win) {
      const key = `${size}x${size}-${mines}`;
      setBestTimes((prev) => {
        const current = prev[key];
        if (!current || time < current.time) {
          const updated = {
            ...prev,
            [key]: { time, size, mines },
          };
          saveBestTimes(updated);
          return updated;
        }
        return prev;
      });
    }
  };

  const clearBestTimes = () => {
    setBestTimes({});
    try {
      localStorage.removeItem(LS_KEY);
    } catch {
      // ignorar
    }
  };

  return {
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
  };
}