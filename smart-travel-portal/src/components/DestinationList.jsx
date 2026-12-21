
import destinations from "../data/destinations.json";
import DestinationCard from "./DestinationCard";

function DestinationList() {
  return (
    <div className="destination-list">
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
        />
      ))}
    </div>
  );
}

export default DestinationList;
