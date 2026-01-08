import { useState } from "react";
import PokemonCard from "./PokemonCard";

function PokemonList({ pokemons, isFavorite, onToggleFavorite }) {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  return (
    <div className="pokemon-list">
      <div className="list">
        {pokemons.map((pokemon) => (
          <button
            key={pokemon.name}
            className="pokemon-item"
            onClick={() => setSelectedPokemon(pokemon)}
          >
            {pokemon.name}
          </button>
        ))}
      </div>

      <PokemonCard
        pokemon={selectedPokemon}
        isFavorite={selectedPokemon ? isFavorite(selectedPokemon.name) : false}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}

export default PokemonList;
