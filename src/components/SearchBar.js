import React from 'react';

 function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <input 
        type="text" 
        placeholder="Character mapping lookup..." 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
      />
      {value && <button className="clear-btn" onClick={() => onChange('')}>×</button>}
    </div>
  );
}
export default SearchBar;