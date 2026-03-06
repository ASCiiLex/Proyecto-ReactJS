export async function fetchCats(limit = 12, category = "") {
  const params = new URLSearchParams({ limit });

  if (category) {
    params.set("category_ids", category);
  }

  const url = `https://api.thecatapi.com/v1/images/search?${params.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Error al cargar imágenes");
  }

  return response.json();
}