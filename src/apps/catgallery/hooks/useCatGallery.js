import { useState } from "react";
import { fetchCats } from "../../../services/catApi";

export function useCatGallery(limit = 12) {
  const [cats, setCats] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadCats(reset = false) {
    setLoading(true);
    setMessage("Cargando imágenes...");

    try {
      const data = await fetchCats(limit, category);
      setCats(reset ? data : [...cats, ...data]);
      setMessage("");
    } catch (err) {
      setMessage("No se pudieron cargar las imágenes.");
    } finally {
      setLoading(false);
    }
  }

  return {
    cats,
    category,
    setCategory,
    loading,
    message,
    loadCats
  };
}