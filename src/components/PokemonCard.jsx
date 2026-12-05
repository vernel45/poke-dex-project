import React from "react";
import { Link } from "react-router-dom";

const PokemonCard = ({ pokemon, showTypes = true }) => {
  return (
    <Link to={`/pokemon/${pokemon.id}`} className="pokemon__link">
      <div className="pokemon__card">
        <p className="pokemon__id">#{pokemon.id}</p>
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
          alt={pokemon.name}
          className="pokemon__img"
        />
        <h2 className="pokemon__name">{pokemon.name}</h2>

        <div className="pokemon__info">
          <div className="pokemon__height">
            <p>Height</p>
            <h4>{pokemon.height / 10} m</h4>
          </div>

          <div className="pokemon__weight">
            <p>Weight</p>
            <h4>{pokemon.weight / 10} kg</h4>
          </div>
        </div>
        {showTypes && (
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
        )}
        <div className="pokemon__btn">View Details</div>
      </div>
    </Link>
  );
};

export default PokemonCard;
