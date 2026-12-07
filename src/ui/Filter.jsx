import React from "react";

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="filter__container">
      <h2 className="results__title">Pokemon Results</h2>

      <select
        className="filter"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      >
        <option value="default">Sort Pokemon</option>
        <option value="Alphabetical">A-Z</option>
        <option value="Alphabetical">Z-A</option>
        <option value="ID">ID</option>
      </select>
    </div>
  );
};

export default Filter;
