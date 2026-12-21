
import packages from "../data/packages.json";
import PackageCard from "./PackageCard";

function PackageList() {
  return (
    <div className="package-list">
      {packages.map((packageInfo) => (
        <PackageCard
          key={packageInfo.id}
          packageInfo={packageInfo}
        />
      ))}
    </div>
  );
}

export default PackageList;
