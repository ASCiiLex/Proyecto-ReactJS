// ===============================
// VALIDACIÓN
// ===============================
export function isValid(board, num, row, col) {
  for (let c = 0; c < 9; c++) {
    if (board[row][c] === num) return false;
  }

  for (let r = 0; r < 9; r++) {
    if (board[r][col] === num) return false;
  }

  const br = Math.floor(row / 3) * 3;
  const bc = Math.floor(col / 3) * 3;

  for (let r = br; r < br + 3; r++) {
    for (let c = bc; c < bc + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }

  return true;
}

// ===============================
// SOLVER
// ===============================
export function findEmpty(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === "") return [r, c];
    }
  }
  return null;
}

export function solveSudoku(board) {
  const empty = findEmpty(board);
  if (!empty) return true;

  const [row, col] = empty;

  for (let num = 1; num <= 9; num++) {
    if (isValid(board, num, row, col)) {
      board[row][col] = num;

      if (solveSudoku(board)) return true;

      board[row][col] = "";
    }
  }

  return false;
}

// ===============================
// GENERADOR DE TABLEROS
// ===============================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function generateSolvedBoard() {
  const board = Array.from({ length: 9 }, () => Array(9).fill(""));

  const fill = () => {
    const empty = findEmpty(board);
    if (!empty) return true;

    const [row, col] = empty;
    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    for (const num of nums) {
      if (isValid(board, num, row, col)) {
        board[row][col] = num;
        if (fill()) return true;
        board[row][col] = "";
      }
    }
    return false;
  };

  fill();
  return board;
}

export function generatePuzzle(difficulty) {
  const solved = generateSolvedBoard();
  const puzzle = solved.map((row) => [...row]);

  let clues;
  switch (difficulty) {
    case "facil":
      clues = 40;
      break;
    case "media":
      clues = 32;
      break;
    case "dificil":
      clues = 26;
      break;
    default:
      clues = 32;
  }

  let cellsToRemove = 81 - clues;
  const positions = shuffle(
    Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9])
  );

  for (const [r, c] of positions) {
    if (cellsToRemove <= 0) break;
    puzzle[r][c] = "";
    cellsToRemove--;
  }

  return { puzzle, solved };
}