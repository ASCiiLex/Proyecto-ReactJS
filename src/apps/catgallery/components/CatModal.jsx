export default function CatModal({ url, onClose }) {
  if (!url) return null;

  return (
    <div id="cat-modal" className="cat-modal" onClick={onClose}>
      <div className="cat-modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="cat-modal-close" onClick={onClose}>
          ×
        </span>
        <img id="cat-modal-img" src={url} alt="Gato grande" />
      </div>
    </div>
  );
}