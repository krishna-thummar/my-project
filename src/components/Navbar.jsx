import React from "react";

export default function Navbar({ title }) {
  return (
    <div style={{ padding: "12px 18px", background: "#fff", borderBottom: "1px solid #e5e7eb" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontWeight: 600 }}>{title}</div>
        <div className="small">Welcome</div>
      </div>
    </div>
  );
}
