import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/Navbar";
import { getCounts } from "../api/index";

export default function Dashboard() {
  const [role, setRole] = useState("user");
  const [counts, setCounts] = useState({
    userCount: 0,
    productCount: 0,
    categoryCount: 0,
    ownProductCount: 0,
  });

  useEffect(() => {
    // Get role from localStorage safely
    const storedRole = localStorage.getItem("role") || "user";
    const token = localStorage.getItem("token");
    
    setRole(storedRole);

    // Fetch dashboard counts only if token exists
    const loadCounts = async () => {
      if (!token) {
        console.warn("No token found in localStorage");
        return;
      }
      
      try {
        const data = await getCounts();
        console.log("Dashboard counts loaded:", data);

        setCounts({
          userCount: data.userCount ?? data.user_count ?? 0,
          productCount: data.productCount ?? data.product_count ?? 0,
          categoryCount: data.categoryCount ?? data.category_count ?? 0,
          ownProductCount:
            data.ownProductCount ?? data.own_product_count ?? 0,
        });
      } catch (err) {
        console.error("Failed to load counts:", err);
      }
    };

    loadCounts();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ marginLeft: 220, width: "100%" }}>
        <Navbar title="Dashboard" />
        <div style={{ padding: 20 }}>
          <h2>Welcome — {role ? role.toUpperCase() : "USER"}</h2>

          {role === "admin" ? (
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              <div className="container" style={{ flex: 1, textAlign: "center" }}>
                <h3>User Count</h3>
                <div style={{ fontSize: 28 }}>{counts.userCount}</div>
              </div>
              <div className="container" style={{ flex: 1, textAlign: "center" }}>
                <h3>Product Count</h3>
                <div style={{ fontSize: 28 }}>{counts.productCount}</div>
              </div>
              <div className="container" style={{ flex: 1, textAlign: "center" }}>
                <h3>Category Count</h3>
                <div style={{ fontSize: 28 }}>{counts.categoryCount}</div>
              </div>
            </div>
          ) : (
            <div className="container" style={{ marginTop: 12, textAlign: "center" }}>
              <h3>Your Product Count</h3>
              <div style={{ fontSize: 28 }}>{counts.ownProductCount}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
