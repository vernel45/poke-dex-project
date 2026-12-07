import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "../components/PokemonCard";
import Skeleton from "../components/Skeleton";
import Search from "../ui/Search.jsx";

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const api = "https://pokeapi.co/api/v2/pokemon?limit=24";
  async function fetchPokemon() {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(api);
      const results = response.data.results;

      const pokemonDetails = await Promise.all(
        results.map(async (item) => {
          const response = await axios.get(item.url);
          return response.data;
        }),
      );
      setPokemon(pokemonDetails);
    } catch (error) {
      setError("Failed to load Pokémon.");
      console.error(error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
  }
  useEffect(() => {
    fetchPokemon();
  }, []);

return (
  <section id="pokemon">
    <div className="pokemon__container">

      <h1 className="pokemon__title">
        Explore Pokémon
      </h1>

<Search searchPokemon={setSearchTerm} />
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
            {pokemon.map((item) => (
              <PokemonCard
                key={item.id}
                pokemon={item}
              />
            ))}
          </>
        )}
      </div>

    </div>
  </section>
);

};
export default PokemonList;
