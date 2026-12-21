
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => String(item.id) === id
  );

  if (!destination) {
    return (
      <div className="page">
        <h1>Destination Not Found</h1>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{destination.name}</h1>

      <img
        src={destination.image}
        alt={destination.name}
        style={{ width: "100%", maxWidth: "700px", borderRadius: "12px" }}
      />

      <h3>{destination.location}</h3>
      <p>{destination.description}</p>
      <h3>Estimated Price: ₹{destination.price}</h3>

      <Link to="/destinations" className="explore-btn">
        Back to Destinations
      </Link>
    </div>
  );
}

export default DestinationDetails;
