import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Utensils,
  Table,
  User,
  LogOut,
} from "lucide-react";
import axiosClient from "../../service/axiosClient";
const handleLogout = () => {
  const confirmLogout = window.confirm(
    "Bạn có chắc chắn muốn đăng xuất không?"
  );

  if (!confirmLogout) return;

  // 1. Xóa JWT
  localStorage.removeItem("token");

  // 2. Xóa Authorization header (nếu có)
  delete axiosClient.defaults.headers.common["Authorization"];

  // 3. Reload lại trang (reset toàn bộ app state)
  window.location.reload();
};

const StaffSidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const itemStyle = (active) => ({
    textDecoration: "none",
    borderRadius: 8,
    background: active ? "#2563eb" : "transparent",
    color: active ? "#fff" : "#cbd5f5",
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
          style={{ background: "#2563eb" }}
        >
          S
        </div>
        <span className="fw-bold">Staff Panel</span>
      </div>

      {/* MENU */}
      <div className="flex-grow-1 px-3 py-3">

        {/* STAFF PANEL */}
        <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>
          STAFF PANEL
        </div>

        <Link
          to="/staff/dashboard"
          className="d-flex align-items-center gap-3 px-3 py-2 mb-3"
          style={itemStyle(isActive("/staff/dashboard"))}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        {/* WORK MANAGEMENT */}
        <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>
          WORK MANAGEMENT
        </div>

        <Link
          to="cashierPaymentScreen"
          className="d-flex align-items-center gap-3 px-3 py-2 mb-1"
          style={itemStyle(isActive("/staff/orders"))}
        >
          <Utensils size={20} />
          Orders
        </Link>

        <Link
          to="/staff/bookings"
          className="d-flex align-items-center gap-3 px-3 py-2 mb-1"
          style={itemStyle(isActive("/staff/bookings"))}
        >
          <ClipboardList size={20} />
          Bookings
        </Link>

        

        <Link
          to="/staff/profile"
          className="d-flex align-items-center gap-3 px-3 py-2 mb-1"
          style={itemStyle(isActive("/staff/profile"))}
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
        }}
      >
        <LogOut size={18} />
        Đăng xuất
      </button>


    </div>
  );
};

export default StaffSidebar;
