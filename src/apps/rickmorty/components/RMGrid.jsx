import RMCard from "./RMCard";

export default function RMGrid({ characters, onSelect }) {
  return (
    <div id="rm-grid" className="rm-grid">
      {characters.map(char => (
        <RMCard
          key={char.id}
          character={char}
          onClick={() => onSelect(char)}
        />
      ))}
    </div>
  );
}