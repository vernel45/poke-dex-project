import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import PokemonCard from '../components/PokemonCard'

const PokemonList = () => {
    const [pokemon, setPokemon] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
        async function fetchPokemon() {
           const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=24&utm_source=chatgpt.com')
        }
    
    )
  return (
    <div>
      
    </div>
  )
}

export default PokemonList
