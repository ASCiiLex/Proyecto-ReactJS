import { useState } from "react";
import { useCatGallery } from "../hooks/useCatGallery";
import CatControls from "../components/CatControls";
import CatGrid from "../components/CatGrid";
import CatModal from "../components/CatModal";
import "../../../assets/catgallery.css";

export default function CatGalleryApp() {
  const {
    cats,
    category,
    setCategory,
    loading,
    message,
    loadCats
  } = useCatGallery();

  const [modalUrl, setModalUrl] = useState(null);

  return (
    <section>
      <h2>CatGallery</h2>

      <CatControls
        category={category}
        setCategory={setCategory}
        loadCats={loadCats}
      />

      {loading && <p>Cargando imágenes...</p>}
      {message && <p>{message}</p>}

      <CatGrid cats={cats} onSelect={setModalUrl} />

      <CatModal url={modalUrl} onClose={() => setModalUrl(null)} />
    </section>
  );
}