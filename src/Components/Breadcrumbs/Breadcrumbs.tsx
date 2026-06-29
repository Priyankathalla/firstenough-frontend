import React, { useContext } from "react";
import { BreadcrumbContext } from "../../Context/BreadcrumbContext";
import "../../styles/Breadcrumbs.css";

const Breadcrumbs: React.FC = () => {
  const { breadcrumbs } = useContext(BreadcrumbContext);

  if (!Array.isArray(breadcrumbs)) return null;

  return (
    <div className="breadcrumb">
      {breadcrumbs.map((crumb, i) => (
        <span key={i}>
          {crumb}
          {i < breadcrumbs.length - 1 && " > "}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumbs;
