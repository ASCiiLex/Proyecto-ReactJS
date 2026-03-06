export function createEmptyBoard(size) {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({
      mine: false,
      number: 0,
      revealed: false,
      flagged: false
    }))
  );
}

export function placeMines(board, mines) {
  const size = board.length;
  let placed = 0;

  while (placed < mines) {
    const x = Math.floor(Math.random() * size);
    const y = Math.floor(Math.random() * size);

    if (!board[x][y].mine) {
      board[x][y].mine = true;
      placed++;
    }
  }
}

export function calculateNumbers(board) {
  const size = board.length;
  const dirs = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];

  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      if (board[x][y].mine) continue;

      let count = 0;

      dirs.forEach(([dx, dy]) => {
        const nx = x + dx;
        const ny = y + dy;

        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (board[nx][ny].mine) count++;
        }
      });

      board[x][y].number = count;
    }
  }
}