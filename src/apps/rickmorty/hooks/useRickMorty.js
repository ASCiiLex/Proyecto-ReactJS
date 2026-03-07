import { useState, useEffect } from "react";
import { fetchCharacters } from "../../../services/rickMortyApi";

export function useRickMorty() {
  const [characters, setCharacters] = useState([]);

  // Filtros
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Favoritos
  const [favorites, setFavorites] = useState([]);

  // Historial
  const [searchHistory, setSearchHistory] = useState([]);

  // Cargar favoritos e historial
  useEffect(() => {
    const favs = localStorage.getItem("rm_favorites");
    if (favs) setFavorites(JSON.parse(favs));

    const hist = localStorage.getItem("rm_search_history");
    if (hist) setSearchHistory(JSON.parse(hist));
  }, []);

  const saveFavorites = (list) => {
    setFavorites(list);
    localStorage.setItem("rm_favorites", JSON.stringify(list));
  };

  const toggleFavorite = (char) => {
    const exists = favorites.some((c) => c.id === char.id);
    if (exists) {
      saveFavorites(favorites.filter((c) => c.id !== char.id));
    } else {
      saveFavorites([...favorites, char]);
    }
  };

  const clearFavorites = () => saveFavorites([]);

  const saveHistory = (list) => {
    setSearchHistory(list);
    localStorage.setItem("rm_search_history", JSON.stringify(list));
  };

  const addToHistory = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setSearchHistory((prev) => {
      const without = prev.filter((t) => t.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...without].slice(0, 10);
      saveHistory(updated);
      return updated;
    });
  };

  const clearSearchHistory = () => saveHistory([]);

  async function loadCharacters() {
    setLoading(true);
    setMessage("Cargando personajes...");

    try {
      const data = await fetchCharacters(page, {
        name: search,
        status,
        species,
        type,
        gender,
      });

      setCharacters(data.results);
      setTotalPages(data.info.pages);
      setMessage("");

      if (data.results.length > 0 && search.trim()) {
        addToHistory(search);
      }
    } catch {
      setCharacters([]);
      setTotalPages(1);
      setMessage("No se encontraron personajes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCharacters();
  }, [page, search, status, species, type, gender]);

  return {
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
  };
}