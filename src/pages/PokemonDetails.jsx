import React, {useState, useEffect} from 'react',
import { useParams, useNavigate } from 'react-router-dom';

const PokemonDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
const [pokemon, setPokemon] = useState(true);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchPokemon = async () => {
    setLoading(true);
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();
    setPokemon(data);
    setLoading(false);
  }
    fetchPokemon();
}, [id]);

const api=`https://pokeapi.co/api/v2/pokemon/${id}`;

if (loading) {
  return <h2>Loading Pokemon...</h2>;
}

if (!pokemon) {
  return <h2>Pokemon not found</h2>;
}
  return (
  <section id="pokemon__details">
    <div className="details__container">

      <button
        className="details__back"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <div className="details__header">

        <p className="details__id">
          #{pokemon.id}
        </p>

        <h1 className="details__name">
          {pokemon.name}
        </h1>

        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
          alt={pokemon.name}
          className="details__img"
        />

      </div>
    </div>
  </section>
);
}

export default PokemonDetails
