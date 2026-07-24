const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <section className="search-bar">
      <span className="material-icons-outlined">search</span>

      <input
        type="search"
        placeholder="Search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </section>
  );
};

export default SearchBar;