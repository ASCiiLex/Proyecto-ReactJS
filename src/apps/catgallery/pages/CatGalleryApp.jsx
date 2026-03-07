import { useState } from "react";
import { useCatGallery } from "../hooks/useCatGallery";
import CatControls from "../components/CatControls";
import CatGrid from "../components/CatGrid";
import CatModal from "../components/CatModal";
import "../../../assets/catgallery.css";

export default function CatGalleryApp() {
  const {
    cats,
    favorites,
    toggleFavorite,
    clearFavorites,

    category,
    setCategory,
    breed,
    setBreed,
    breedQuery,
    setBreedQuery,
    filteredBreeds,
    setFilteredBreeds,

    loading,
    message,
    loadCats,
    clearCatsAndFilters,
  } = useCatGallery();

  const [modalUrl, setModalUrl] = useState(null);

  return (
    <section>
      <h2>CatGallery</h2>

      <CatControls
        category={category}
        setCategory={setCategory}
        breed={breed}
        setBreed={setBreed}
        breedQuery={breedQuery}
        setBreedQuery={setBreedQuery}
        filteredBreeds={filteredBreeds}
        setFilteredBreeds={setFilteredBreeds}
        loadCats={loadCats}
        clearCatsAndFilters={clearCatsAndFilters}
      />

      {loading && <p>Cargando imágenes...</p>}
      {message && <p>{message}</p>}

      <CatGrid
        cats={cats}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        onSelect={setModalUrl}
      />

      <h3>Favoritos</h3>
      <button onClick={clearFavorites}>Limpiar favoritos</button>

      <CatGrid
        cats={favorites}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        onSelect={setModalUrl}
      />

      <CatModal url={modalUrl} onClose={() => setModalUrl(null)} />
    </section>
  );
}