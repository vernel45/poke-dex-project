import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "./PokemonCard.jsx";
import Skeleton from "./Skeleton.jsx";
import Search from "../ui/Search.jsx";
import Filter from "../ui/Filter.jsx";

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("default");

  const api = "https://pokeapi.co/api/v2/pokemon?limit=151";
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

  const filteredPokemon = pokemon.filter((item) =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  item.id.toString().includes(searchTerm) ||
  item.types.some((type) =>
    type.type.name.includes(searchTerm.toLowerCase())
  )
);

if (filter === "A-Z") {
    filteredPokemon.sort((a, b) => a.name.localeCompare(b.name));
  } else if (filter === "Z-A") {
    filteredPokemon.sort((a, b) => b.name.localeCompare(a.name));
  } else if (filter === "ID") {
    filteredPokemon.sort((a, b) => a.id - b.id);
  }

  return (
    <section id="pokemon">
      <div className="pokemon__container">
        <Search searchPokemon={setSearchTerm} />
        <Filter filter={filter} setFilter={setFilter} />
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
              {filteredPokemon.map((item) => (
                <PokemonCard key={item.id} pokemon={item} />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
};
export default PokemonList;
