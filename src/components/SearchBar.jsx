function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="field search">
      <label htmlFor="search">Search by name</label>
      <input
        id="search"
        type="search"
        placeholder="Type a student name..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
