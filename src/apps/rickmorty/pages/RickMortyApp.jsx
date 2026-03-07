import { useState } from "react";
import { useRickMorty } from "../hooks/useRickMorty";

import RMControls from "../components/RMControls";
import RMGrid from "../components/RMGrid";
import RMPagination from "../components/RMPagination";
import RMModal from "../components/RMModal";
import "../../../assets/rickmorty.css";

export default function RickMortyApp() {
  const {
    characters,
    search,
    setSearch,
    status,
    setStatus,
    species,
    setSpecies,
    type,
    setType,
    gender,
    setGender,

    page,
    setPage,
    totalPages,
    loading,
    message,

    favorites,
    toggleFavorite,
    clearFavorites,

    searchHistory,
    clearSearchHistory,
  } = useRickMorty();

  const [modalChar, setModalChar] = useState(null);

  return (
    <section>
      <h2>Rick & Morty Explorer</h2>

      <RMControls
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        species={species}
        setSpecies={setSpecies}
        type={type}
        setType={setType}
        gender={gender}
        setGender={setGender}
        setPage={setPage}
        searchHistory={searchHistory}
        clearSearchHistory={clearSearchHistory}
      />

      {loading && <p>Cargando personajes...</p>}
      {message && <p>{message}</p>}

      <RMGrid
        characters={characters}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        onSelect={setModalChar}
      />

      <RMPagination page={page} totalPages={totalPages} setPage={setPage} />

      <h3>Favoritos</h3>
      <button onClick={clearFavorites}>Limpiar favoritos</button>

      <RMGrid
        characters={favorites}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        onSelect={setModalChar}
      />

      <RMModal character={modalChar} onClose={() => setModalChar(null)} />
    </section>
  );
}