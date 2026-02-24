import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$24,500",
    trend: "+12%",
    isUp: true,
  },
  {
    title: "New Users",
    value: "1,250",
    trend: "+5%",
    isUp: true,
  },
  {
    title: "Active Sessions",
    value: "5,000",
    trend: null, // Hình mẫu có chart nhỏ line thay vì số, ở đây ta để trống hoặc xử lý sau
    isUp: true,
  },
  {
    title: "Conversion Rate",
    value: "3.8%",
    trend: "+0.5%",
    isUp: true,
  },
];

const ManagerStatsGrid = () => (
  <div className="row g-4 mb-4">
    {stats.map((item, i) => (
      <div key={i} className="col-12 col-md-6 col-xl-3">
        <div className="card border-0 shadow-sm rounded-1 h-100"> 
          <div className="card-body p-4">
            <h6 className="text-muted fw-normal mb-3" style={{fontSize: '14px'}}>{item.title}</h6>
            <div className="d-flex justify-content-between align-items-end">
                <h3 className="fw-bold mb-0 text-dark">{item.value}</h3>
                {item.trend && (
                    <span className={`small fw-medium ${item.isUp ? 'text-success' : 'text-danger'} d-flex align-items-center bg-light px-2 py-1 rounded`}>
                        {item.isUp ? <ArrowUpRight size={14} className="me-1"/> : <ArrowDownRight size={14} className="me-1"/>}
                        {item.trend}
                    </span>
                )}
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default ManagerStatsGrid;