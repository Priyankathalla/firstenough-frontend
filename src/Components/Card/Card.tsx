import React, { ReactNode } from "react";
import "../../styles/Card.css";

export interface CardProps {
  icon?: ReactNode;
  title: string;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ icon, title, className, onClick }) => {
  return (
    <div
      className={`custom-card ${className ?? ""}`}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      {icon && <div className="card-icon-wrapper">{icon}</div>}
      <h3>{title}</h3>
    </div>
  );
};

export default Card;
