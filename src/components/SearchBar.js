import React from 'react';

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder || "Search for events or stalls..."}
        value={value}
        onChange={onChange}
      />
      <button>
        <i className="fas fa-search"></i>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
