import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const Search = ({searchPokemon}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const handleSubmit = (event) => {
    event.preventDefault();
    searchPokemon(searchTerm.trim());
  };
  
  return (
    <div className="search__container">
      <h1 className="search__title">Search Pokemon</h1>

      <form
        className="search__form"
        onSubmit={handleSubmit}
      >
        <input
          className="search__bar"
          type="text"
          placeholder="Search by Name, Type, or ID..."
          
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />

        <button
          className="search__btn"
          type="submit">
            
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
          </form>
    </div>

  )
}

export default Search;
