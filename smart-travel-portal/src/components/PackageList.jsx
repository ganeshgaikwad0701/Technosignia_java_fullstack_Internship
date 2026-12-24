
import packages from "../data/packages.json";
import PackageCard from "./PackageCard";

function PackageList() {
  return (
    <div className="package-list">
      {packages.length > 0 ? (
        packages.map((packageInfo) => (
          <PackageCard
            key={packageInfo.id}
            packageInfo={packageInfo}
          />
        ))
      ) : (
        <p className="empty-message">
          No packages available at the moment.
          Please check again later.
        </p>
      )}
    </div>
  );
}

export default PackageList;
