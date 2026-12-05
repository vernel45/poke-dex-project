import React, { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";

const Home = () => {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    async function getPokemon() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await res.json();
      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const detailsRes = await fetch(pokemon.url);
          const details = await detailsRes.json();

          return {
            id: details.id,
            name: details.name,
            image: details.sprites.front_default,
            types: details.types,
            height: details.height,
            weight: details.weight,
          };
        }),
      );
  
      setPokemon(pokemonDetails);
      const firstPokemon = data.results[0];

      const detailsRes = await fetch(firstPokemon.url);
      const details = await detailsRes.json();


      setPokemon(
        data.results.map((pokemon, index) => ({
          id: index + 1,
          name: pokemon.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
        })),
      );
    }
    getPokemon();
  }, []);

  return (
    <div className="pokemon__list">
      {pokemon.map((pokemon) => (
        <PokemonCard pokemon={pokemon} key={pokemon.id} />
      ))}
    </div>
  );
};

export default Home;
