export default function RMCard({ character, onClick }) {
  return (
    <div className="rm-card" onClick={onClick}>
      <img src={character.image} alt={character.name} />
      <div className="rm-card-info">
        <h3>{character.name}</h3>
        <p><strong>Estado:</strong> {character.status}</p>
        <p><strong>Especie:</strong> {character.species}</p>
        <p><strong>Origen:</strong> {character.origin.name}</p>
      </div>
    </div>
  );
}