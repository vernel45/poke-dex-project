import { useEffect, useState } from "react";
import Search from "../ui/Search";
import Filter from "../ui/Filter";
import PokemonCard from "../components/PokemonCard";

function Pokemon() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("default");

  const searchPokemon = (searchTerm) => {
    setSearch(searchTerm.toLowerCase());
  };

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        );

        if (!response.ok) {
          throw new Error("Could not fetch Pokémon");
        }

        const data = await response.json();
        setPokemon(data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPokemon();
  }, []);

  const filteredPokemon = pokemon.filter((item) =>
    item.name.includes(search) ||
    String(item.id).includes(search) ||
    (item.types ?? []).some((type) =>
      type.type.name.includes(search)
    )
  );

  return (
    <main>
      <Search onSearch={searchPokemon} />
      <Filter filter={filter} setFilter={setFilter} />

      {filteredPokemon.map((item) => (
        <PokemonCard key={item.id} pokemon={item} />
      ))}
    </main>
  );
}

export default Pokemon;
