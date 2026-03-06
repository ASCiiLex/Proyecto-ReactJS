export default function CatCard({ url, onClick }) {
  return (
    <div className="cat-card" onClick={onClick}>
      <img src={url} alt="Gato" />
    </div>
  );
}