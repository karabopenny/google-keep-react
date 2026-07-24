import SearchBar from "./SearchBar.jsx";
import keepLogo from "../assets/keep-logo.png";


const Navigation = ({
  searchTerm,
  setSearchTerm,
  darkMode,
  setDarkMode,
}) => {
  return (
    <header className="navigation">
      <section>
        <span className="material-icons-outlined">menu</span>

        <span
  className="material-icons-outlined keep-logo"
  style={{ color: "#fbbc04" }}
>
  lightbulb_2
</span>

        <h1 className="keep-title">Keep</h1>

        <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
      </section>

      <section>
  <button onClick={() => setDarkMode(!darkMode)}>
    {darkMode ? "☀️" : "🌙"}
  </button>

  <span className="material-icons-outlined">refresh</span>
  <span className="material-icons-outlined">grid_view</span>
  <span className="material-icons-outlined">settings</span>
  <span className="material-icons-outlined">apps</span>
  <span className="material-icons-outlined">account_circle</span>
</section>
    </header>
  );
};

export default Navigation;