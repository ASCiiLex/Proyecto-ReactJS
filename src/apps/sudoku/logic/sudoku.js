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