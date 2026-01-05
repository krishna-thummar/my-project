

import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const role = localStorage.getItem("role") || "user";

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="sidebar">
      <div className="logo">Dashboard</div>

      <nav>
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>

          {role === "admin" && (
            <>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/manage-users">Manage users</Link></li>
            </>
          )}

          {role === "user" && (
            <>
              <li><Link to="/products">My Products</Link></li>
            </>
          )}

          <li><button className="logout-btn" onClick={handleLogout}>Logout</button></li>
        </ul>
      </nav>
    </div>
  );
}
