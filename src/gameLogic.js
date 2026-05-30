// Pure game-logic helpers for the tic-tac-toe app.

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/**
 * Returns { winner: 'X' | 'O', line: number[] } if there's a winner,
 * otherwise null.
 */
export function calculateWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return { winner: squares[a], line };
    }
  }
  return null;
}

/**
 * Returns a status string describing the game state.
 */
export function getStatus(squares, isXNext) {
  const result = calculateWinner(squares);
  if (result) {
    return `Winner: ${result.winner}`;
  }
  if (squares.every((s) => s !== null)) {
    return 'Draw';
  }
  return `Turn: ${isXNext ? 'X' : 'O'}`;
}

function isBoardFull(squares) {
  return squares.every((s) => s !== null);
}

/**
 * Minimax with alpha-beta pruning. Returns a score from the perspective
 * of the maximizing player (`aiPlayer`).
 *
 * Scoring rewards faster wins and slower losses so the AI picks the
 * quickest path to victory and delays defeat for as long as possible.
 */
function minimax(squares, currentPlayer, aiPlayer, depth, alpha, beta) {
  const result = calculateWinner(squares);
  if (result) {
    if (result.winner === aiPlayer) return 10 - depth;
    return depth - 10;
  }
  if (isBoardFull(squares)) {
    return 0;
  }

  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  const isMaximizing = currentPlayer === aiPlayer;
  let best = isMaximizing ? -Infinity : Infinity;

  for (let i = 0; i < 9; i++) {
    if (squares[i] !== null) continue;

    squares[i] = currentPlayer;
    const score = minimax(
      squares,
      currentPlayer === aiPlayer ? humanPlayer : aiPlayer,
      aiPlayer,
      depth + 1,
      alpha,
      beta,
    );
    squares[i] = null;

    if (isMaximizing) {
      if (score > best) best = score;
      if (best > alpha) alpha = best;
    } else {
      if (score < best) best = score;
      if (best < beta) beta = best;
    }
    if (beta <= alpha) break;
  }

  return best;
}

/**
 * Returns the index of the best move for the current player using minimax.
 * Returns -1 if no move is available.
 */
export function getBestMove(squares, isXNext) {
  if (calculateWinner(squares) || isBoardFull(squares)) {
    return -1;
  }

  const aiPlayer = isXNext ? 'X' : 'O';
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  const working = squares.slice();

  let bestScore = -Infinity;
  let bestMove = -1;

  for (let i = 0; i < 9; i++) {
    if (working[i] !== null) continue;
    working[i] = aiPlayer;
    const score = minimax(
      working,
      humanPlayer,
      aiPlayer,
      1,
      -Infinity,
      Infinity,
    );
    working[i] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }

  return bestMove;
}
