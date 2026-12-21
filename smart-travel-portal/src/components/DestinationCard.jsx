
import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-info">
        <h2>{destination.name}</h2>
        <p>{destination.location}</p>
        <p>{destination.description}</p>
        <h3>Estimated Price: ₹{destination.price}</h3>

        <Link
          to={`/destinations/${destination.id}`}
          className="explore-btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default DestinationCard;
