function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  if (!pokemon) {
    return (
      <div className="pokemon-card">
        <p>Selecciona un Pokémon para ver sus detalles.</p>
      </div>
    );
  }

  const img = pokemon.image || pokemon.sprites?.front_default || "";

  return (
    <div className="pokemon-card">
      <h2 className="pokemon-name">{pokemon.name}</h2>

      {img ? (
        <img src={img} alt={pokemon.name} className="pokemon-image" />
      ) : (
        <p>Sin imagen disponible</p>
      )}

      <p><strong>Altura:</strong> {pokemon.height}m</p>
      <p><strong>Peso:</strong> {pokemon.weight}kg</p>
      <p><strong>Tipo:</strong> {pokemon.type}</p>

      <button
        className="favorite-button"
        onClick={() => onToggleFavorite(pokemon)}
      >
        {isFavorite ? "💖 Quitar favorito" : "❤️ Favorito"}
      </button>
    </div>
  );
}

export default PokemonCard;
