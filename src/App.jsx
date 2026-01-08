import { useEffect, useMemo, useState } from "react";
import { fetchPokemons } from "./services/pokeApi";
import PokemonList from "./components/PokemonList";
import SearchBar from "./components/SearchBar";
import "./styles/styles.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState("");
  const [noResults, setNoResults] = useState(false);

  // ✅ Favoritos
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  const LIMIT = 20;
  const MAX_AUTO_FETCH = 200;

  const loadPokemons = async () => {
    if (loading) return;

    setLoading(true);
    const data = await fetchPokemons(LIMIT, offset);

    setPokemons((prev) => {
      const map = new Map(prev.map((p) => [p.name, p]));
      data.forEach((p) => map.set(p.name, p));
      return Array.from(map.values());
    });

    setOffset((prev) => prev + LIMIT);
    setLoading(false);
  };

  useEffect(() => {
    loadPokemons();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Persistir favoritos
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // ✅ Funciones favoritos
  const isFavorite = (pokemonName) => favorites.includes(pokemonName);

  const toggleFavorite = (pokemon) => {
    setFavorites((prev) => {
      if (prev.includes(pokemon.name)) {
        return prev.filter((n) => n !== pokemon.name);
      }
      return [...prev, pokemon.name];
    });
  };

  const filteredPokemons = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return pokemons;
    return pokemons.filter((p) => p.name.toLowerCase().includes(term));
  }, [pokemons, search]);

  // ✅ auto-cargar si buscas algo que aún no está cargado
  useEffect(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      setNoResults(false);
      return;
    }

    if (filteredPokemons.length > 0) {
      setNoResults(false);
      return;
    }

    if (loading) return;

    if (pokemons.length >= MAX_AUTO_FETCH) {
      setNoResults(true);
      return;
    }

    loadPokemons();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, pokemons.length, loading, filteredPokemons.length]);

  return (
    <div className="app">
      <h1>Pokédex</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <div className="loader" />}

      {noResults && !loading && (
        <p className="no-results">
          No encontré "{search}" (intenté cargar más automáticamente).
        </p>
      )}

      {/* ✅ Aquí pasamos favoritos y toggle */}
      <PokemonList
        pokemons={filteredPokemons}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />

      <button onClick={loadPokemons} disabled={loading} className="load-more">
        {loading ? "Cargando..." : "Cargar más"}
      </button>
    </div>
  );
}

export default App;
