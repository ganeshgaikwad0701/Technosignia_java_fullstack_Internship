
function PackageCard({ packageInfo }) {
  return (
    <div className="package-card">
      <h2>{packageInfo.name}</h2>

      <p>{packageInfo.duration}</p>

      <p>{packageInfo.description}</p>

      <h3>Price: ₹{packageInfo.price}</h3>
    </div>
  );
}

export default PackageCard;
