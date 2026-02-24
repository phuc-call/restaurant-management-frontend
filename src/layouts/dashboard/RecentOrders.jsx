import React from "react";
import { MoreHorizontal, ChefHat, CheckCircle2, Clock } from "lucide-react";

const orders = [
  { id: 105, table: 5, total: "1,450,000 ₫", time: "2m ago", status: "Cooking", items: 4 },
  { id: 104, table: 2, total: "320,000 ₫", time: "12m ago", status: "Ready", items: 2 },
  { id: 103, table: 8, total: "780,000 ₫", time: "25m ago", status: "Served", items: 5 },
  { id: 102, table: 1, total: "120,000 ₫", time: "32m ago", status: "Served", items: 1 },
];

const statusBadge = (status) => {
    switch(status) {
        case 'Cooking': return <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill"><ChefHat size={12} className="me-1"/> Cooking</span>;
        case 'Ready': return <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill"><CheckCircle2 size={12} className="me-1"/> Ready</span>;
        default: return <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle rounded-pill">Served</span>;
    }
}

const RecentOrders = () => (
  <div className="card border-0 shadow-sm rounded-4 h-100">
    <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
      <h5 className="fw-bold m-0">Incoming Orders</h5>
      <a href="#" className="text-decoration-none small fw-bold">View All</a>
    </div>
    <div className="card-body p-0">
      <div className="list-group list-group-flush">
        {orders.map((o) => (
          <div key={o.id} className="list-group-item px-4 py-3 border-light-subtle action-hover">
            <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold text-dark">#{o.id}</span>
                    <span className="text-muted small">• Table {o.table}</span>
                </div>
                {statusBadge(o.status)}
            </div>
            <div className="d-flex justify-content-between align-items-end">
                <div>
                    <div className="small text-muted mb-1">{o.items} items ordered</div>
                    <div className="fw-bold text-primary">{o.total}</div>
                </div>
                <div className="small text-muted d-flex align-items-center">
                    <Clock size={14} className="me-1"/> {o.time}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default RecentOrders;