// ============================================
// 4. AdminLayout.jsx - Cập nhật để loại bỏ padding thừa
// ============================================
import React from "react";
import AdminHeader from "./DashboardHeader";
import AdminSidebar from "./AdminSidebar";
import AdminFooter from "./AdminFooter";
import { Outlet } from "react-router-dom";
import "../../assets/css/admin.css";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <AdminHeader />

      <div className="admin-container">
        <AdminSidebar />

        {/* KHUNG NỘI DUNG - Loại bỏ padding vì PageWrapper đã có */}
        <main className="admin-main bg-light">
          <Outlet context={{ role: "ADMIN" }} />
        </main>
      </div>

      <AdminFooter />
    </div>
  );
};

export default AdminLayout;