export default function CatModal({ url, onClose }) {
  if (!url) return null;

  return (
    <div className="cat-modal">
      <div className="cat-modal-content">
        <span className="cat-modal-close" onClick={onClose}>
          &times;
        </span>
        <img src={url} alt="Cat" />
      </div>
    </div>
  );
}