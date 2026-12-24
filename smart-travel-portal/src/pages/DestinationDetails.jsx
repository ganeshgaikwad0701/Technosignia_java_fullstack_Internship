
import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => String(item.id) === id
  );

  if (!destination) {
    return (
      <div className="details-page">
        <div className="details-not-found">
          <h1>404 - Destination Not Found</h1>
          <p>Sorry, this destination does not exist.</p>
          <Link to="/destinations" className="back-btn">
            Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">

      <div className="details-container">

        <div className="details-header">
          <h1>{destination.name}</h1>
          <p>Explore the beauty of {destination.name}</p>
        </div>

        <img
          className="details-image"
          src={destination.image}
          alt={destination.name}
        />

        <div className="details-content">

          <h2>About {destination.name}</h2>

          <p className="details-location">
            📍 {destination.location}
          </p>

          <p className="details-description">
            {destination.description}
          </p>

          <div className="details-section">
            <h2>Tourist Attractions</h2>

            <div className="attractions-grid">
              {destination.attractions.map((place, index) => (
                <div className="attraction-card" key={index}>
                  📍 {place}
                </div>
              ))}
            </div>
          </div>

          <div className="details-info-grid">

            <div className="info-card">
              <h3>🌤️ Best Time to Visit</h3>
              <p>{destination.bestTime}</p>
            </div>

            <div className="info-card">
              <h3>💰 Estimated Budget</h3>
              <p>{destination.estimatedBudget}</p>
            </div>

          </div>

          <div className="travel-info">
            <h2>✈️ Travel Information</h2>
            <p>{destination.travelInfo}</p>
          </div>

          <div className="details-footer">
            <Link to="/destinations" className="back-btn">
              ← Back to Destinations
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default DestinationDetails;
