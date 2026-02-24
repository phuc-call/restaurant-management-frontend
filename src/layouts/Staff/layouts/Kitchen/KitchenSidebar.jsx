import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Flame,
  CheckCircle,
  UtensilsCrossed,
  Package,
  User,
  LogOut,
} from "lucide-react";
import axiosClient from "../../../../service/axiosClient";

const handleLogout = () => {
  const confirmLogout = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
  if (!confirmLogout) return;

  localStorage.removeItem("token");
  delete axiosClient.defaults.headers.common["Authorization"];
  window.location.reload();
};

const KitchenSidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const itemStyle = (active) => ({
    textDecoration: "none",
    borderRadius: 8,
    background: active ? "#2563eb" : "transparent",
    color: active ? "#fff" : "#cbd5f5",
    padding: "10px 12px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 4,
  });

  return (
    <div
      style={{
        width: 250,
        height: "100vh",
        background: "#0f172a",
        color: "#e5e7eb",
        position: "sticky",
        top: 0,
      }}
      className="d-flex flex-column"
    >
      {/* LOGO */}
      <div
        className="d-flex align-items-center gap-2 px-4"
        style={{ height: 64, borderBottom: "1px solid #1e293b" }}
      >
        <div
          className="fw-bold text-white px-2 py-1 rounded"
          style={{ background: "#16a34a" }}
        >
          🍳
        </div>
        <span className="fw-bold">Kitchen Panel</span>
      </div>

      {/* MENU */}
      <div className="flex-grow-1 px-3 py-3">
        {/* KITCHEN PANEL */}
        <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>
          KITCHEN PANEL
        </div>

        <Link
          to="/kitchen/dashboard"
          style={itemStyle(isActive("/kitchen/dashboard"))}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        {/* ORDERS */}
        <div
          style={{ fontSize: 11, color: "#94a3b8", margin: "12px 0 6px" }}
        >
          ORDER FLOW
        </div>

        <Link
          to="/kitchen/orders"
          style={itemStyle(isActive("/kitchen/orders"))}
        >
          <ClipboardList size={20} />
          All Orders
        </Link>

        <Link
          to="/kitchen/pending"
          style={itemStyle(isActive("/kitchen/cooking"))}
        >
          <Flame size={20} />
          Cooking
        </Link>

      
        <Link
          to="/kitchen/history"
          style={itemStyle(isActive("/kitchen/completed"))}
        >
          <CheckCircle size={20} />
          Completed
        </Link>

        {/* MANAGEMENT */}
        <div
          style={{ fontSize: 11, color: "#94a3b8", margin: "12px 0 6px" }}
        >
          MANAGEMENT
        </div>

       
        <Link
          to="/kitchen/profile"
          style={itemStyle(isActive("/kitchen/profile"))}
        >
          <User size={20} />
          Profile
        </Link>
      </div>

      {/* FOOTER */}
      <button
        onClick={handleLogout}
        className="w-100 d-flex align-items-center gap-2 px-3 py-2"
        style={{
          background: "#1e293b",
          border: "none",
          color: "#e5e7eb",
          borderRadius: 8,
          margin: 12,
        }}
      >
        <LogOut size={18} />
        Đăng xuất
      </button>
    </div>
  );
};

export default KitchenSidebar;
