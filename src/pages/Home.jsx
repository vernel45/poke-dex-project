import React, { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";

const Home = () => {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    async function getPokemon() {
      const res = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151"
      );

      const data = await res.json();

      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const detailsRes = await fetch(pokemon.url);
          const details = await detailsRes.json();

          return details;
        })
      );

      setPokemon(pokemonDetails);
    }

    getPokemon();
  }, []);

  return (
   <div className="pokemon__list">
  {pokemon.map((pokemon) => (
    <PokemonCard
      pokemon={pokemon}
      key={pokemon.id}
      showTypes={false}
    />
  ))}
</div>
  );
};

export default Home;