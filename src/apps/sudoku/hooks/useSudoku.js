import { useState } from "react";
import { solveSudoku, isValid } from "../logic/sudoku";

export function useSudoku() {
  const [board, setBoard] = useState(
    Array.from({ length: 9 }, () => Array(9).fill(""))
  );
  const [message, setMessage] = useState("");

  const updateCell = (r, c, value) => {
    const newBoard = structuredClone(board);

    if (value === "" || /^[1-9]$/.test(value)) {
      newBoard[r][c] = value === "" ? "" : parseInt(value);
      setBoard(newBoard);
    } else {
      setMessage("Solo se permiten números del 1 al 9.");
    }
  };

  const clearBoard = () => {
    setBoard(Array.from({ length: 9 }, () => Array(9).fill("")));
    setMessage("");
  };

  const validateSudokuRules = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = board[r][c];
        if (val !== "") {
          board[r][c] = "";
          const ok = isValid(board, val, r, c);
          board[r][c] = val;
          if (!ok) return false;
        }
      }
    }
    return true;
  };

  const solve = () => {
    setMessage("");

    if (!validateSudokuRules()) {
      setMessage("Hay errores en el Sudoku. Revisa las celdas.");
      return;
    }

    const newBoard = structuredClone(board);

    if (solveSudoku(newBoard)) {
      setBoard(newBoard);
      setMessage("Sudoku resuelto correctamente.");
    } else {
      setMessage("No tiene solución.");
    }
  };

  return {
    board,
    message,
    updateCell,
    clearBoard,
    solve
  };
}