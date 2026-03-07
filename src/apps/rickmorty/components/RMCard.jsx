export default function RMCard({ character, onClick, toggleFavorite, isFavorite }) {
  return (
    <div className="rm-card" onClick={onClick}>
      <img src={character.image} alt={character.name} />

      <div className="rm-card-info">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
        <p>{character.status}</p>
      </div>

      <button
        className={`rm-fav-btn ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(character);
        }}
      >
        ⭐
      </button>
    </div>
  );
}