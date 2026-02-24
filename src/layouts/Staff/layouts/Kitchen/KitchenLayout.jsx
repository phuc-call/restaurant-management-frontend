// KitchenLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import KitchenSidebar from "./KitchenSidebar";

const KitchenLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* SIDEBAR */}
      <KitchenSidebar />

      {/* CONTENT */}
      <main style={{ flex: 1, padding: 24 }}>
        <Outlet />
      </main>
    </div>
  );
};

export default KitchenLayout;
