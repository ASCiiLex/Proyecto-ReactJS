import CatCard from "./CatCard";

export default function CatGrid({ cats, favorites, toggleFavorite, onSelect }) {
  return (
    <div id="cat-grid" className="cat-grid">
      {cats.map((cat) => (
        <CatCard
          key={cat.id}
          cat={cat}
          onClick={() => onSelect(cat.url)}
          toggleFavorite={toggleFavorite}
          isFavorite={favorites.some((f) => f.id === cat.id)}
        />
      ))}
    </div>
  );
}