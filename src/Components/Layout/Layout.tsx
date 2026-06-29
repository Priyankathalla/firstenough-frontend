import React, { ReactNode } from "react";
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import "../../styles/Layout.css";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout-app">
      <Navbar />
      <div className="layout-main">
        <Sidebar />
        <div className="layout-content">
          <Breadcrumbs />
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
