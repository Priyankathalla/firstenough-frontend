import React from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../../styles/Navbar.css";

const Navbar: React.FC = () => {
  return (
    <header className="topnav">
      {/* Left logo */}
      <img src="/Firstenough.png" alt="FirstEnough Logo" className="logo" />

      {/* Center title image */}
      <img src="/Firstenoughtitle.png" alt="FirstEnough Title" className="titleImage" />

      {/* Logout button on top-right */}
      <Link to="/logout" className="logoutButton">
        <FaSignOutAlt className="logoutIcon" />
        Logout
      </Link>
    </header>
  );
};

export default Navbar;
