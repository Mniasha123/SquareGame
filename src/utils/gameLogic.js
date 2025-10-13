// Initialize a new game board with two random tiles
export const initializeBoard = (size) => {
  // Create empty board
  const board = Array(size).fill().map(() => Array(size).fill(0));
  
  // Add two random tiles
  addRandomTile(board);
  addRandomTile(board);
  
  return board;
};

// Add a random tile (2 or 4) to an empty cell
export const addRandomTile = (board) => {
  const emptyCells = [];
  
  // Find all empty cells
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === 0) {
        emptyCells.push({ row: i, col: j });
      }
    }
  }
  
  // If there are empty cells, add a new tile
  if (emptyCells.length > 0) {
    const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    board[row][col] = Math.random() < 0.9 ? 2 : 4; // 90% chance of 2, 10% chance of 4
  }
  
  return board;
};

// Check if any moves are possible
export const canMove = (board) => {
  // Check for empty cells
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === 0) {
        return true;
      }
    }
  }
  
  // Check for adjacent cells with the same value
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length - 1; j++) {
      if (board[i][j] === board[i][j + 1]) {
        return true;
      }
    }
  }
  
  for (let i = 0; i < board.length - 1; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === board[i + 1][j]) {
        return true;
      }
    }
  }
  
  return false;
};

// Move the board in a specific direction
export const moveBoard = (board, direction) => {
  const size = board.length;
  const newBoard = JSON.parse(JSON.stringify(board)); // Deep copy
  let scoreToAdd = 0;
  let merged = false;
  
  // Helper function to move a row/column
  const move = (line) => {
    // Remove zeros
    const nonZeros = line.filter(cell => cell !== 0);
    
    // Merge adjacent equal values
    for (let i = 0; i < nonZeros.length - 1; i++) {
      if (nonZeros[i] === nonZeros[i + 1]) {
        nonZeros[i] *= 2;
        scoreToAdd += nonZeros[i];
        nonZeros.splice(i + 1, 1);
        merged = true;
      }
    }
    
    // Fill with zeros
    const result = [...nonZeros];
    while (result.length < size) {
      result.push(0);
    }
    
    return result;
  };
  
  // Process each row/column based on direction
  if (direction === 'left') {
    for (let i = 0; i < size; i++) {
      const row = newBoard[i];
      const newRow = move(row);
      if (JSON.stringify(row) !== JSON.stringify(newRow)) {
        merged = true;
      }
      newBoard[i] = newRow;
    }
  } else if (direction === 'right') {
    for (let i = 0; i < size; i++) {
      const row = [...newBoard[i]].reverse();
      const newRow = move(row).reverse();
      if (JSON.stringify(newBoard[i]) !== JSON.stringify(newRow)) {
        merged = true;
      }
      newBoard[i] = newRow;
    }
  } else if (direction === 'up') {
    for (let j = 0; j < size; j++) {
      const col = newBoard.map(row => row[j]);
      const newCol = move(col);
      if (JSON.stringify(col) !== JSON.stringify(newCol)) {
        merged = true;
      }
      for (let i = 0; i < size; i++) {
        newBoard[i][j] = newCol[i];
      }
    }
  } else if (direction === 'down') {
    for (let j = 0; j < size; j++) {
      const col = newBoard.map(row => row[j]).reverse();
      const newCol = move(col).reverse();
      const oldCol = newBoard.map(row => row[j]);
      if (JSON.stringify(oldCol) !== JSON.stringify(newCol)) {
        merged = true;
      }
      for (let i = 0; i < size; i++) {
        newBoard[i][j] = newCol[i];
      }
    }
  }
  
  // Add a new random tile if the board changed
  if (merged) {
    addRandomTile(newBoard);
  }
  
  return { newBoard, scoreToAdd, merged };
};