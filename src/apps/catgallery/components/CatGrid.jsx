import CatCard from "./CatCard";

export default function CatGrid({ cats, onSelect }) {
  return (
    <div id="cat-grid" className="cat-grid">
      {cats.map(cat => (
        <CatCard
          key={cat.id}
          url={cat.url}
          onClick={() => onSelect(cat.url)}
        />
      ))}
    </div>
  );
}