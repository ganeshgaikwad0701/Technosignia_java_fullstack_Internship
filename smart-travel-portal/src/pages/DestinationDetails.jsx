
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => String(item.id) === id
  );

  // Conditional Rendering
  if (!destination) {
    return (
      <div className="page">
        <h1>Destination Not Found</h1>
        <p>Sorry, this destination does not exist.</p>

        <Link to="/destinations" className="explore-btn">
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{destination.name}</h1>

      <img
        src={destination.image}
        alt={destination.name}
        style={{
          width: "100%",
          maxWidth: "700px",
          borderRadius: "12px"
        }}
      />

      <h3>Location: {destination.location}</h3>

      <p>{destination.description}</p>

      <h2>Tourist Attractions</h2>
      <ul>
        {destination.attractions.map((place, index) => (
          <li key={index}>{place}</li>
        ))}
      </ul>

      <h2>Best Time to Visit</h2>
      <p>{destination.bestTime}</p>

      <h2>Estimated Budget</h2>
      <p>{destination.estimatedBudget}</p>

      <h2>Travel Information</h2>
      <p>{destination.travelInfo}</p>

      <Link to="/destinations" className="explore-btn">
        Back to Destinations
      </Link>
    </div>
  );
}

export default DestinationDetails;
