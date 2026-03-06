export default function SudokuCell({ value, onChange, bold, error }) {
  return (
    <input
      type="text"
      maxLength={1}
      className={`sdk-cell ${bold ? "sdk-user" : ""} ${error ? "sdk-error" : ""}`}
      value={value === "" ? "" : value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}