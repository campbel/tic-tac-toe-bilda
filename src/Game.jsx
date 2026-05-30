import { useCallback, useEffect, useMemo, useState } from 'react';
import Board from './Board.jsx';
import {
  calculateWinner,
  getBestMove,
  getStatus,
} from './gameLogic.js';

const EMPTY_BOARD = Array(9).fill(null);

function Game() {
  const [squares, setSquares] = useState(EMPTY_BOARD);
  const [isXNext, setIsXNext] = useState(true);
  const [vsAI, setVsAI] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);

  const winnerInfo = useMemo(() => calculateWinner(squares), [squares]);
  const winningLine = winnerInfo?.line ?? null;
  const status = getStatus(squares, isXNext);
  const isGameOver =
    winnerInfo !== null || squares.every((s) => s !== null);

  const handleSquareClick = useCallback(
    (index) => {
      if (squares[index] !== null || winnerInfo) return;
      if (vsAI && !isXNext) return; // wait for AI

      const next = squares.slice();
      next[index] = isXNext ? 'X' : 'O';
      setSquares(next);
      setIsXNext(!isXNext);
    },
    [squares, isXNext, vsAI, winnerInfo],
  );

  const resetGame = useCallback(() => {
    setSquares(EMPTY_BOARD);
    setIsXNext(true);
    setAiThinking(false);
  }, []);

  const handleModeToggle = useCallback(() => {
    setVsAI((prev) => !prev);
    setSquares(EMPTY_BOARD);
    setIsXNext(true);
    setAiThinking(false);
  }, []);

  // AI move effect — runs when it's O's turn in single player mode.
  useEffect(() => {
    if (!vsAI) return;
    if (isXNext) return;
    if (winnerInfo) return;
    if (squares.every((s) => s !== null)) return;

    setAiThinking(true);
    const timer = setTimeout(() => {
      const move = getBestMove(squares, false);
      if (move >= 0) {
        const next = squares.slice();
        next[move] = 'O';
        setSquares(next);
        setIsXNext(true);
      }
      setAiThinking(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [vsAI, isXNext, squares, winnerInfo]);

  const statusClass = winnerInfo
    ? 'status status-winner'
    : isGameOver
      ? 'status status-draw'
      : 'status';

  const boardDisabled = aiThinking || isGameOver;

  return (
    <section className="game">
      <h1 className="title">Tic Tac Toe</h1>

      <div className="mode-toggle" role="group" aria-label="Game mode">
        <button
          type="button"
          className={`mode-btn ${!vsAI ? 'mode-btn-active' : ''}`}
          onClick={() => {
            if (vsAI) handleModeToggle();
          }}
        >
          2 Players
        </button>
        <button
          type="button"
          className={`mode-btn ${vsAI ? 'mode-btn-active' : ''}`}
          onClick={() => {
            if (!vsAI) handleModeToggle();
          }}
        >
          Vs AI
        </button>
      </div>

      <div className={statusClass} aria-live="polite">
        {aiThinking && !winnerInfo ? 'AI is thinking...' : status}
      </div>

      <Board
        squares={squares}
        onSquareClick={handleSquareClick}
        winningLine={winningLine}
        disabled={boardDisabled}
      />

      <button type="button" className="reset-btn" onClick={resetGame}>
        New Game
      </button>

      <p className="hint">
        {vsAI
          ? 'You play as X. The AI uses minimax — it will never lose.'
          : 'Take turns: X starts, then O.'}
      </p>
    </section>
  );
}

export default Game;
