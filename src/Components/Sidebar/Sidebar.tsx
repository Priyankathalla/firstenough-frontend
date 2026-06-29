import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTachometerAlt, FaUser, FaCog, FaEdit } from "react-icons/fa";
import "../../styles/Sidebar.css";

const Sidebar: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;

  const menuItems = [
    {
      name: "Dashboard",
      path: "/Dashboard",
      icon: <FaTachometerAlt className="dashboard-icon" />,
    },
    {
      name: "Add Rules",
      path: "/Edit_PO",
      icon: <FaEdit className="edit-icon" />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUser className="profile-icon" />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog className="settings-icon" />,
    },
  ];

  return (
    <aside className="sidebar">
      <nav>
        <ul>
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`link ${isActive ? "active" : ""}`}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
