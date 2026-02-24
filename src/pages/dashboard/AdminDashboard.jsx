import React from "react";
import StatsGrid from "../../layouts/dashboard/StatsGrid";
import MonthlySalesChart from "../../layouts/dashboard/MonthlySalesChart";
import TableBookingStatusChart from "../../layouts/dashboard/ableBookingStatusChart";
import RecentActivities from "../../layouts/dashboard/RecentActivities";

const AdminDashboard = () => {
  return (
    <div className="container-fluid py-4">
      <h2 className="fw-bold mb-4">Dashboard Overview</h2>

      {/* 4 thẻ nằm ngang */}
      <StatsGrid />

      {/* 2 biểu đồ nằm ngang */}
      <div className="row g-4 mt-2">
        <div className="col-12 col-lg-6">
          <MonthlySalesChart />
        </div>

        <div className="col-12 col-lg-6">
          <TableBookingStatusChart />
        </div>
      </div>

      {/* Recent Activities */}
      <RecentActivities />
    </div>
  );
};

export default AdminDashboard;
