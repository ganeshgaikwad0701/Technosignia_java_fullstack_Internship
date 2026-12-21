
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h2>Travel Explorer</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>

      </nav>
    </header>
  );
}

export default Header;
