import { useState, useEffect } from "react";
import { fetchCharacters } from "../../../services/rickMortyApi";

export function useRickMorty() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadCharacters() {
    setLoading(true);
    setMessage("Cargando personajes...");

    try {
      const data = await fetchCharacters(page, search);
      setCharacters(data.results);
      setTotalPages(data.info.pages);
      setMessage("");
    } catch {
      setCharacters([]);
      setMessage("No se encontraron personajes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCharacters();
  }, [page, search]);

  return {
    characters,
    search,
    setSearch,
    page,
    setPage,
    totalPages,
    loading,
    message
  };
}