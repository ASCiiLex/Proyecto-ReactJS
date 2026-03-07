const API_URL = "https://rickandmortyapi.com/api/character/";

export async function fetchCharacters(page, filters) {
  const params = new URLSearchParams({ page });

  if (filters.name) params.append("name", filters.name);
  if (filters.status) params.append("status", filters.status);
  if (filters.species) params.append("species", filters.species);
  if (filters.type) params.append("type", filters.type);
  if (filters.gender) params.append("gender", filters.gender);

  const res = await fetch(`${API_URL}?${params.toString()}`);

  if (!res.ok) throw new Error("Error en la búsqueda");

  return res.json();
}