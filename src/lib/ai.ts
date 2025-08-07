export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[];

export const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkWinner(board: Board): Player | "Draw" | null {
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return board[a];
    }
  }
  return board.every(Boolean) ? "Draw" : null;
}

function score(result: ReturnType<typeof checkWinner>, depth: number): number {
  if (result === "X") return 10 - depth;
  if (result === "O") return depth - 10;
  if (result === "Draw") return 0;
  return 0;
}

export function availableMoves(board: Board): number[] {
  const moves: number[] = [];
  board.forEach((c, i) => {
    if (!c) moves.push(i);
  });
  return moves;
}

export function minimax(
  board: Board,
  isMax: boolean,
  depth: number
): { score: number; move: number | null } {
  const result = checkWinner(board);
  if (result) return { score: score(result, depth), move: null };

  let best: { score: number; move: number | null };
  if (isMax) {
    best = { score: -Infinity, move: null };
    for (const move of availableMoves(board)) {
      board[move] = "X";
      const s = minimax(board, false, depth + 1).score;
      board[move] = null;
      if (s > best.score) best = { score: s, move };
    }
  } else {
    best = { score: Infinity, move: null };
    for (const move of availableMoves(board)) {
      board[move] = "O";
      const s = minimax(board, true, depth + 1).score;
      board[move] = null;
      if (s < best.score) best = { score: s, move };
    }
  }
  return best;
}

export function computeAIMove(board: Board, aiPlays: Player): number {
  // If AI is O, invert perspective by swapping roles
  if (aiPlays === "X") {
    const { move } = minimax([...board], true, 0);
    return move ?? availableMoves(board)[0];
  } else {
    // Mirror board symbols so minimax still thinks "X" is the maximizing player
    const mapped: Board = board.map((c) =>
      c === "X" ? "O" : c === "O" ? "X" : null
    );
    const { move } = minimax(mapped, true, 0);
    if (move == null) return availableMoves(board)[0];
    // translate move back
    return move;
  }
}