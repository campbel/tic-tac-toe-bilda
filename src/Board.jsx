import Square from './Square.jsx';

function Board({ squares, onSquareClick, winningLine, disabled }) {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {squares.map((value, i) => (
        <Square
          key={i}
          value={value}
          onClick={() => onSquareClick(i)}
          isWinning={winningLine?.includes(i) ?? false}
          disabled={disabled}
        />
      ))}
    </div>
  );
}

export default Board;
