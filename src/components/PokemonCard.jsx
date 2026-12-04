import React from 'react'

const PokemonCard = () => {
  return (
    <div className="pokemon__card">
        <p className="pokemon__id">
            #{pokemon.id}
        </p>
        <img src={pokemon.image} alt={pokemon.name} 
        className="pokemon__img"
        />
      
    </div>
  )
}

export default PokemonCard
