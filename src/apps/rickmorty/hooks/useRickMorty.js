import { useState, useEffect } from "react";
import { fetchCharacters } from "../../../services/rickMortyApi";

export function useRickMorty() {
  const [characters, setCharacters] = useState([]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);

  // Cargar favoritos e historial desde localStorage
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

  const saveHistory = (list) => {
    setSearchHistory(list);
    localStorage.setItem("rm_search_history", JSON.stringify(list));
  };

  const toggleFavorite = (char) => {
    const exists = favorites.some((c) => c.id === char.id);
    if (exists) {
      const updated = favorites.filter((c) => c.id !== char.id);
      saveFavorites(updated);
    } else {
      const updated = [...favorites, char];
      saveFavorites(updated);
    }
  };

  const clearFavorites = () => {
    saveFavorites([]);
  };

  const addToHistory = (term) => {
    const trimmed = term.trim();
    if (!trimmed) return;

    setSearchHistory((prev) => {
      const without = prev.filter((t) => t.toLowerCase() !== trimmed.toLowerCase());
      const updated = [trimmed, ...without].slice(0, 10); // máx 10 términos
      saveHistory(updated);
      return updated;
    });
  };

  const clearSearchHistory = () => {
    saveHistory([]);
  };

  async function loadCharacters() {
    setLoading(true);
    setMessage("Cargando personajes...");

    try {
      const data = await fetchCharacters(page, search);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  return {
    characters,
    search,
    setSearch,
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