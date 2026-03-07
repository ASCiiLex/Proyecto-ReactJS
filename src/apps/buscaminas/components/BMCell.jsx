export default function BMCell({ cell, onLeftClick, onRightClick }) {
  let content = "";

  if (cell.revealed) {
    if (cell.mine) content = "💣";
    else if (cell.number > 0) content = cell.number;
  } else if (cell.flagged) {
    content = "🚩";
  }

  return (
    <div
      className={`bm-cell ${cell.revealed ? "revealed" : ""} ${
        cell.mine && cell.revealed ? "mine" : ""
      }`}
      data-number={cell.number || 0}
      onClick={onLeftClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onRightClick();
      }}
    >
      {content}
    </div>
  );
}