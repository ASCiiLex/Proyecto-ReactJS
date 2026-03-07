const API_URL = "https://api.thecatapi.com/v1";

export async function fetchCats(limit = 12, category = "", breed = "") {
  const params = new URLSearchParams({ limit });

  if (category) params.append("category_ids", category);
  if (breed) params.append("breed_ids", breed);

  const res = await fetch(`${API_URL}/images/search?${params.toString()}`);
  if (!res.ok) throw new Error("Error al cargar gatos");
  return res.json();
}

export async function fetchBreeds() {
  const res = await fetch(`${API_URL}/breeds`);
  if (!res.ok) throw new Error("Error al cargar razas");
  return res.json();
}