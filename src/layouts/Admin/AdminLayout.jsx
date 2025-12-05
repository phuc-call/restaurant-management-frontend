import React from "react";
import AdminHeader from "./AdminHeader";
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

        <main className="admin-main w-full max-w-full">
          <Outlet />
        </main>
      </div>

      <AdminFooter />
    </div>
  );
};

export default AdminLayout;
