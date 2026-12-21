
import { useState } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "./DestinationCard";

function DestinationList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");

  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || destination.category === category;

    const matchesRegion =
      region === "All" || destination.region === region;

    const matchesBudget =
      budget === "All" ||
      (budget === "under7000" && destination.price < 7000) ||
      (budget === "7000-10000" &&
        destination.price >= 7000 &&
        destination.price <= 10000) ||
      (budget === "above10000" && destination.price > 10000);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesRegion &&
      matchesBudget
    );
  });

  return (
    <div>
      {/* Search and Filters */}
      <div className="destination-controls">

        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Beach">Beach</option>
          <option value="Mountain">Mountain</option>
          <option value="Historical">Historical</option>
          <option value="Nature">Nature</option>
        </select>

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="All">All Regions</option>
          <option value="West India">West India</option>
          <option value="North India">North India</option>
          <option value="South India">South India</option>
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="All">All Budgets</option>
          <option value="under7000">Below ₹7,000</option>
          <option value="7000-10000">₹7,000 - ₹10,000</option>
          <option value="above10000">Above ₹10,000</option>
        </select>

      </div>

      {/* Destination Cards */}
      <div className="destination-list">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))
        ) : (
          <p>No destinations found. Please try another search or filter.</p>
        )}
      </div>
    </div>
  );
}

export default DestinationList;
