import React from "react";
import { User, Clock } from "lucide-react";

// Thêm dữ liệu giả lập chi tiết hơn
const tables = [
  { number: 1, status: "Occupied", guests: 4, time: "45m" },
  { number: 2, status: "Available", guests: 0, time: "" },
  { number: 3, status: "Occupied", guests: 2, time: "12m" },
  { number: 4, status: "Available", guests: 0, time: "" },
  { number: 5, status: "Reserved", guests: 0, time: "18:00" },
  { number: 6, status: "Billing", guests: 6, time: "1h 20m" },
];

const TableStatus = () => (
  <div className="card border-0 shadow-sm rounded-4 h-100">
    <div className="card-header bg-white border-0 pt-4 px-4 pb-2">
      <div className="d-flex justify-content-between align-items-center">
        <h5 className="fw-bold m-0">Live Floor Status</h5>
        <div className="dropdown">
           <button className="btn btn-light btn-sm rounded-pill fw-medium border">2nd Floor ▼</button>
        </div>
      </div>
    </div>
    <div className="card-body p-4">
      <div className="row g-3">
        {tables.map((t) => {
          // Logic màu sắc dựa trên trạng thái
          let bgClass = "bg-light border-light";
          let textClass = "text-secondary";
          
          if (t.status === "Occupied") { bgClass = "bg-danger-subtle border-danger-subtle"; textClass = "text-danger"; }
          if (t.status === "Available") { bgClass = "bg-success-subtle border-success-subtle"; textClass = "text-success"; }
          if (t.status === "Reserved") { bgClass = "bg-warning-subtle border-warning-subtle"; textClass = "text-warning"; }
          if (t.status === "Billing") { bgClass = "bg-dark text-white"; textClass = "text-white"; } // Khách đang thanh toán

          return (
            <div key={t.number} className="col-6 col-md-4">
              <div className={`card h-100 border-2 rounded-4 text-center p-3 cursor-pointer ${bgClass}`} style={{transition: 'all 0.2s'}}>
                <div className="mb-2 d-flex justify-content-between align-items-center">
                    <span className={`badge rounded-pill ${t.status === 'Billing' ? 'bg-white text-dark' : 'bg-white bg-opacity-50'} ${textClass} border-0`}>{t.status}</span>
                </div>
                <h4 className={`fw-bold mb-1 ${textClass}`}>T-{t.number}</h4>
                
                {t.status !== 'Available' ? (
                  <div className={`d-flex justify-content-center gap-2 small ${textClass} opacity-75`}>
                     <span className="d-flex align-items-center"><User size={12} className="me-1"/>{t.guests}</span>
                     <span className="d-flex align-items-center"><Clock size={12} className="me-1"/>{t.time}</span>
                  </div>
                ) : (
                    <div className="small text-muted opacity-50 py-1">- Empty -</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

export default TableStatus;