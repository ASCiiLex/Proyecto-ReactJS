export default function SudokuCell({ value, onChange, bold, error, readOnly, borders }) {
  const style = {
    borderRight: borders?.right ? "3px solid #000" : "1px solid #ccc",
    borderBottom: borders?.bottom ? "3px solid #000" : "1px solid #ccc",
  };

  return (
    <input
      type="text"
      maxLength={1}
      className={`sdk-cell ${bold ? "sdk-user" : ""} ${error ? "sdk-error" : ""}`}
      style={style}
      value={value === "" ? "" : value}
      onChange={(e) => onChange(e.target.value)}
      readOnly={readOnly}
    />
  );
}