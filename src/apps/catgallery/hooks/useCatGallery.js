import { useState, useEffect } from "react";
import { fetchCats, fetchBreeds } from "../../../services/catApi";

export function useCatGallery(limit = 12) {
  const [cats, setCats] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [category, setCategory] = useState("");
  const [breed, setBreed] = useState("");
  const [breeds, setBreeds] = useState([]);
  const [breedQuery, setBreedQuery] = useState("");
  const [filteredBreeds, setFilteredBreeds] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Cargar favoritos desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("cat_favorites");
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const saveFavorites = (list) => {
    setFavorites(list);
    localStorage.setItem("cat_favorites", JSON.stringify(list));
  };

  const toggleFavorite = (cat) => {
    const exists = favorites.some((f) => f.id === cat.id);
    if (exists) {
      const updated = favorites.filter((f) => f.id !== cat.id);
      saveFavorites(updated);
    } else {
      const updated = [...favorites, cat];
      saveFavorites(updated);
    }
  };

  const clearFavorites = () => {
    saveFavorites([]);
  };

  // Cargar lista de razas
  useEffect(() => {
    async function loadBreeds() {
      try {
        const data = await fetchBreeds();
        setBreeds(data);
      } catch {
        console.error("No se pudieron cargar las razas.");
      }
    }
    loadBreeds();
  }, []);

  // Autocompletado
  useEffect(() => {
    if (!breedQuery.trim()) {
      setFilteredBreeds([]);
      setBreed("");
      return;
    }

    const q = breedQuery.toLowerCase();
    const matches = breeds.filter((b) =>
      b.name.toLowerCase().includes(q)
    );

    setFilteredBreeds(matches.slice(0, 8));
  }, [breedQuery, breeds]);

  async function loadCats(reset = false) {
    setLoading(true);
    setMessage("Cargando imágenes...");

    try {
      const data = await fetchCats(limit, category, breed);

      if (data.length === 0) {
        setCats([]);
        setMessage("Sin coincidencias para los filtros seleccionados.");
      } else {
        setCats((prev) => (reset ? data : [...prev, ...data]));
        setMessage("");
      }
    } catch {
      setMessage("No se pudieron cargar las imágenes.");
    } finally {
      setLoading(false);
    }
  }

  function clearCatsAndFilters() {
    setCats([]);
    setCategory("");
    setBreed("");
    setBreedQuery("");
    setFilteredBreeds([]);
    setMessage("");
  }

  return {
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
  };
}