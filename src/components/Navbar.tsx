import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
      <Link to="/animais">Animais</Link>
      <Link to="/livros">Livros</Link>
      <Link to="/pessoas">Pessoas</Link>
      <Link to="/favoritos">Favoritos</Link>
    </nav>
  );
};

export default Navbar;
