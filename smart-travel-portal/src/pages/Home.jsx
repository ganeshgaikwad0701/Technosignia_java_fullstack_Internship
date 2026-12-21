
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Explore the World with Travel Explorer</h1>

      <p>
        Discover beautiful destinations, exciting tour packages
        and unforgettable travel experiences.
      </p>

      <Link to="/destinations" className="explore-btn">
        Explore Destinations
      </Link>
    </div>
  );
}

export default Home;
