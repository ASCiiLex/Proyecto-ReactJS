export default function RMModal({ character, onClose }) {
  if (!character) return null;

  return (
    <div id="rm-modal" className="rm-modal" onClick={onClose}>
      <div className="rm-modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="rm-modal-close" onClick={onClose}>×</span>

        <img id="rm-modal-img" src={character.image} alt={character.name} />

        <div id="rm-modal-info">
          <h2>{character.name}</h2>
          <p><strong>Estado:</strong> {character.status}</p>
          <p><strong>Especie:</strong> {character.species}</p>
          <p><strong>Origen:</strong> {character.origin.name}</p>
          <p><strong>Ubicación actual:</strong> {character.location.name}</p>
        </div>
      </div>
    </div>
  );
}