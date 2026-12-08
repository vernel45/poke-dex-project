import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PokemonDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      setPokemon(data);
      setLoading(false);
    };
    fetchPokemon();
  }, [id]);

  if (loading) {
    return <h2>Loading Pokemon...</h2>;
  }

  if (!pokemon) {
    return <h2>Pokemon not found</h2>;
  }
  return (
    <section id="pokemon__details">
      <div className="details__container">
        <button className="details__back" onClick={() => navigate(-1)}>
          Back
        </button>

        <div className="details__header">
          <p className="details__id">#{pokemon.id}</p>

          <h1 className="details__name">{pokemon.name}</h1>

          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
            alt={pokemon.name}
            className="details__img"
          />
          <div className="details__info">
            <div className="details__height">
              <p>Height</p>
              <h4>{pokemon.height / 10} m</h4>
            </div>

            <div className="details__weight">
              <p>Weight</p>
              <h4>{pokemon.weight / 10} kg</h4>
            </div>
            <div className="details__experience">
              <p>Base Experience</p>
              <h4>{pokemon.base_experience}</h4>
            </div>
          </div>

          <div className="pokemon__types">
            {pokemon.types.map((item) => (
              <div
                key={item.type.name}
                className={`pokemon__type ${item.type.name}`}
              >
                {item.type.name}
              </div>
            ))}
          </div>
          <div className="details__abilities">
            <h2>Abilities</h2>

            {pokemon.abilities.map((item) => (
              <div key={item.ability.name} className="details__ability">
                {item.ability.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PokemonDetails;
