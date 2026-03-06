export async function fetchCharacters(page = 1, search = "") {
  const params = new URLSearchParams({ page });

  if (search) params.set("name", search);

  const url = `https://rickandmortyapi.com/api/character?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("No encontrado");

  return response.json();
}