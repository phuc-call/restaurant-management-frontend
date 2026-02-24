import { Outlet } from "react-router-dom";
import Sidebar from "../../layouts/Manager/Sidebar";
import AdminHeader from "../Admin/DashboardHeader";
import { Bell } from "lucide-react";

const ManagerLayout = () => {
  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <div className="d-none d-lg-block">
        <Sidebar />
      </div>

      {/* Main */}
      <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <AdminHeader />

        {/* PAGE CONTENT */}
        <div className="container-fluid p-4">
          {/* ✅ QUAN TRỌNG */}
          <Outlet context={{ role: "MANAGER" }} />
        </div>
      </div>
    </div>
  );
};

export default ManagerLayout;
