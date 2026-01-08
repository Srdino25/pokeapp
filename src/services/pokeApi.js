import axios from "axios";

const API_LIST_URL = "https://pokeapi.co/api/v2/pokemon";
const API_DETAIL_URL = "https://pokeapi.co/api/v2/pokemon";

export async function fetchPokemonDetails(nameOrUrl) {
  try {
    const url =
      typeof nameOrUrl === "string" && nameOrUrl.startsWith("http")
        ? nameOrUrl
        : `${API_DETAIL_URL}/${nameOrUrl}`;

    const res = await axios.get(url);
    const data = res.data;

    return {
      id: data.id,
      name: data.name,
      image: data.sprites?.front_default || "",
      height: (data.height || 0) / 10,
      weight: (data.weight || 0) / 10,
      type: data.types?.[0]?.type?.name || "unknown",
    };
  } catch (error) {
    console.error("Error al obtener detalles del pokémon:", error);
    return null;
  }
}

export async function fetchPokemons(limit = 20, offset = 0) {
  try {
    const response = await axios.get(`${API_LIST_URL}?limit=${limit}&offset=${offset}`);
    const results = response.data.results; // [{name, url}, ...]

    const detailedPokemons = await Promise.all(
      results.map(async (pokemon) => {
        const detail = await fetchPokemonDetails(pokemon.url);
        if (!detail) return null;

        // ✅ IMPORTANTÍSIMO: conservamos el url para que el click funcione
        return {
          ...detail,
          url: pokemon.url,
        };
      })
    );

    return detailedPokemons.filter(Boolean);
  } catch (error) {
    console.error("Error al obtener los pokémon:", error);
    return [];
  }
}
