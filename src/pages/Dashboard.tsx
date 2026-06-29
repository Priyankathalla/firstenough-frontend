import React from "react";
import { Link } from "react-router-dom";
import { FaMoneyBillWave, FaRegMoneyBillAlt, FaBoxes, FaBuilding, FaCar, FaLaptop, FaBook, FaTools } from "react-icons/fa";
import Layout from "../Components/Layout/Layout";
import Watermark from "../Components/Watermark/Watermark";
import "../styles/Dashboard.css";

interface Section {
  title: string;
  cards: { name: string; icon: React.ElementType; href: string; color: string }[];
}

const sections: Section[] = [
  {
    title: "Purchase Order For",
    cards: [
      { name: "Direct Material", icon: FaMoneyBillWave, href: "/Direct-expenses", color: "#f59e0b" },
      { name: "Indirect Material", icon: FaRegMoneyBillAlt, href: "/indirect-expenses", color: "#10b981" },
      { name: "Movable Assets", icon: FaBoxes, href: "/movable-assets", color: "#3b82f6" },
      { name: "Immovable Assets", icon: FaBuilding, href: "/immovable-assets", color: "#ef4444" },
    ],
  },
  {
    title: "Inventory Management",
    cards: [
      { name: "Vehicles", icon: FaCar, href: "#", color: "#f472b6" },
      { name: "Electronics", icon: FaLaptop, href: "#", color: "#8b5cf6" },
      { name: "Books", icon: FaBook, href: "#", color: "#14b8a6" },
      { name: "Tools", icon: FaTools, href: "#", color: "#facc15" },
    ],
  },
  {
    title: "Departmental Expenses",
    cards: [
      { name: "HR", icon: FaMoneyBillWave, href: "#", color: "#f97316" },
      { name: "IT", icon: FaRegMoneyBillAlt, href: "#", color: "#22c55e" },
      { name: "Marketing", icon: FaBoxes, href: "#", color: "#2563eb" },
      { name: "Operations", icon: FaBuilding, href: "#", color: "#dc2626" },
    ],
  },
  {
    title: "Upcoming Purchases",
    cards: [
      { name: "Furniture", icon: FaBoxes, href: "#", color: "#eab308" },
      { name: "Gadgets", icon: FaLaptop, href: "#", color: "#7c3aed" },
      { name: "Vehicles", icon: FaCar, href: "#", color: "#f472b6" },
      { name: "Books", icon: FaBook, href: "#", color: "#0d9488" },
    ],
  },
  {
    title: "Miscellaneous",
    cards: [
      { name: "Stationery", icon: FaBook, href: "#", color: "#22d3ee" },
      { name: "Software", icon: FaLaptop, href: "#", color: "#a78bfa" },
      { name: "Vehicles", icon: FaCar, href: "#", color: "#f87171" },
      { name: "Tools", icon: FaTools, href: "#", color: "#fde047" },
    ],
  },
];

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <Watermark size={800} opacity={0.2} />
      {/* <h2>Dashboard</h2> */}

      {sections.map((section, idx) => (
        <section className="purchaseOrder" key={idx}>
          <hr className="sectionLine" />
          <h3>{section.title}</h3>
          <div className="dashboard-cards">
            {section.cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Link
                  to={card.href}
                  className="dashboard-card"
                  key={i}
                  style={{ "--hover-color": card.color, "--icon-color": card.color } as React.CSSProperties}
                >
                  <Icon className="cardIcon" />
                  <h3>{card.name}</h3>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </Layout>
  );
};

export default Dashboard;
