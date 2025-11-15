import "./Header.css";
 function Header({ onFilter }) {
  
  const handleFilterChange = (event) => {
    const selectedType = event.target.value;
    onFilter(selectedType);
  };

  return (
    <header className="header">
      <h1 className="logo">🎬Movies</h1>

      <select className="filter-dropdown" onChange={handleFilterChange}>
        <option value="all">All</option>
        <option value="movie">Movies</option>
        <option value="tvshow">TV Shows</option>
      </select>
    </header>
  );
}

export default Header;