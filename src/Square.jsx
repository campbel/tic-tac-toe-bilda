function Square({ value, onClick, isWinning, disabled }) {
  const classes = ['square'];
  if (value === 'X') classes.push('square-x');
  if (value === 'O') classes.push('square-o');
  if (isWinning) classes.push('square-winning');

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={value ? `Square: ${value}` : 'Empty square'}
    >
      {value}
    </button>
  );
}

export default Square;
