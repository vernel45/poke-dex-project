import React, { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import Skeleton from "../components/Skeleton";

const Home = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getPokemon() {
      try {
        setLoading(true);

        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch Pokémon");
        }

        const data = await res.json();

        const pokemonDetails = await Promise.all(
          data.results.map(async (pokemon) => {
            const detailsRes = await fetch(pokemon.url);

            if (!detailsRes.ok) {
              throw new Error("Failed to fetch Pokémon details");
            }

            const details = await detailsRes.json();

            return details;
          })
        );

        setPokemon(pokemonDetails);

      } catch (error) {
        setError("Failed to load Pokémon.");
        console.error(error);

      } finally {
        setLoading(false);
      }
    }

    getPokemon();
  }, []);

  return (
    <div className="pokemon__list">
      {loading ? (
        <>
          {new Array(8).fill(0).map((_, index) => (
            <Skeleton key={index} />
          ))}
        </>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          {pokemon.map((pokemon) => (
            <PokemonCard
              pokemon={pokemon}
              key={pokemon.id}
              showTypes={false}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default Home;