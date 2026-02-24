import React from "react";
import { Search, Bell, ClipboardList } from "lucide-react";
import { Outlet } from "react-router-dom";


import ManagerStatsGrid from "../../layouts/dashboard/ManagerStatsGrid";
import TableStatus from "../../layouts/dashboard/TableStatus";
import RecentOrders from "../../layouts/dashboard/RecentOrders";
import QuickActions from "../../layouts/dashboard/QuickActions";
import Sidebar from "../../layouts/Manager/Sidebar"

// --- Component giả lập Chart Bar (Monthly Sales) ---
const MockBarChart = () => (
    <div className="d-flex align-items-end justify-content-between h-100 px-2 pb-2 gap-2">
        {[40, 60, 35, 70, 50, 65, 80, 55, 45, 75, 60, 40].map((h, i) => (
            <div key={i} className="w-100 d-flex flex-column justify-content-end align-items-center gap-1">
                <div style={{height: `${h}%`, width: '100%', backgroundColor: i % 2 === 0 ? '#3C50E0' : '#80CAEE', borderRadius: '2px'}}></div>
            </div>
        ))}
    </div>
);

// --- Component giả lập Chart Pie (Sales Distribution) ---
const MockPieChart = () => (
     <div className="position-relative d-flex justify-content-center align-items-center" style={{height: '250px'}}>
        {/* CSS Pie Chart đơn giản */}
        <div className="rounded-circle" style={{
            width: '200px', height: '200px',
            background: 'conic-gradient(#3C50E0 0% 40%, #80CAEE 40% 70%, #FF9F43 70% 100%)'
        }}></div>
     </div>
);

const ManagerDashboard = () => {
  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* 1. Sidebar Section */}
      <div className="d-none d-lg-block z-3">
          <Sidebar />
      </div>

      {/* 2. Main Content Section */}
      <div className="flex-grow-1 d-flex flex-column" style={{ height: "100vh", overflowY: "auto", backgroundColor: '#f1f5f9' }}>
        
        {/* Top Header */}
        <header className="bg-white border-bottom sticky-top px-4 py-3 shadow-sm z-2">
            <div className="d-flex justify-content-between w-100 align-items-center">
                {/* Search Box */}
                <div className="d-flex align-items-center gap-3 w-50">
                    <button className="btn btn-light d-lg-none"></button>
                    <div className="input-group d-none d-md-flex" style={{maxWidth: '400px'}}>
                         <input type="text" className="form-control bg-transparent border rounded-pill px-3" placeholder="Search..." />
                         <span className="position-absolute end-0 top-50 translate-middle-y me-3 text-muted"><Search size={18}/></span>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="d-flex align-items-center gap-4">
                    <div className="position-relative cursor-pointer">
                        <Bell size={20} className="text-secondary"/>
                        <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger rounded-circle border border-white"></span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                         <div className="text-end d-none d-md-block">
                             <div className="fw-bold small text-dark">Admin</div>
                             <div className="text-muted" style={{fontSize: '11px'}}>System Manager</div>
                         </div>
                         <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{width: 40, height: 40}}>AD</div>
                    </div>
                </div>
            </div>
        </header>

        {/* Dashboard Content */}
        <div className="container-fluid p-4">
            <h3 className="fw-bold text-dark mb-4">Dashboard Overview</h3>
            <Outlet />
            
            {/* KPI Cards */}
            <ManagerStatsGrid />

            {/* Charts Section */}
            <div className="row g-4 mb-4">
                {/* Monthly Sales Chart */}
                <div className="col-12 col-xl-8">
                    <div className="card border-0 shadow-sm rounded-1 h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
                            <h5 className="fw-bold m-0">Monthly Sales by Region</h5>
                        </div>
                        <div className="card-body">
                            <div style={{height: '300px'}}>
                                <MockBarChart />
                            </div>
                             <div className="d-flex justify-content-center gap-4 mt-3 small text-muted">
                                <span className="d-flex align-items-center"><span className="badge bg-primary me-1 p-1"> </span> North</span>
                                <span className="d-flex align-items-center"><span className="badge bg-info me-1 p-1"> </span> South</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sales Distribution */}
                <div className="col-12 col-xl-4">
                    <div className="card border-0 shadow-sm rounded-1 h-100">
                         <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
                            <h5 className="fw-bold m-0">Sales Distribution</h5>
                        </div>
                        <div className="card-body">
                            <MockPieChart />
                             <div className="d-flex justify-content-center gap-3 mt-4 small text-muted flex-wrap">
                                <span>Product A</span>
                                <span>Product B</span>
                                <span>Product C</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activities / Orders (Placeholder for footer content) */}
            <div className="card border-0 shadow-sm rounded-1">
                <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
                    <h5 className="fw-bold">Recent Activities</h5>
                </div>
                <div className="card-body">
                    <div className="d-flex align-items-center py-2 border-bottom">
                         <div className="small text-muted">New order #1234 from John S. - $150 (2 mins ago)</div>
                    </div>
                     <div className="d-flex align-items-center py-2">
                         <div className="small text-muted">Server connection status: Stable</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;