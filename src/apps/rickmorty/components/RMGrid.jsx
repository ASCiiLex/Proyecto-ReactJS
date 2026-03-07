import RMCard from "./RMCard";

export default function RMGrid({ characters, favorites, toggleFavorite, onSelect }) {
  return (
    <div id="rm-grid" className="rm-grid">
      {characters.map((char) => (
        <RMCard
          key={char.id}
          character={char}
          onClick={() => onSelect(char)}
          toggleFavorite={toggleFavorite}
          isFavorite={favorites.some((f) => f.id === char.id)}
        />
      ))}
    </div>
  );
}