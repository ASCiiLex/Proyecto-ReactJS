export default function CatCard({ cat, onClick, toggleFavorite, isFavorite }) {
  return (
    <div className="cat-card">
      <img src={cat.url} alt="Cat" onClick={onClick} />

      <button
        className={`fav-btn ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(cat);
        }}
      >
        ⭐
      </button>
    </div>
  );
}