import React from "react";
import KitchenOrderCard from "./KitchenOrderCard";
import { Clock, CheckCircle } from "lucide-react";

const WaitingOrders = ({ orders, onTake }) => {
  return (
    <div
      className="card"
      style={{
        backgroundColor: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        height: "100%",
      }}
    >
      {/* HEADER */}
      <div
        className="card-header"
        style={{
          backgroundColor: "#fff7ed",
          borderBottom: "1px solid #fed7aa",
          padding: "12px 16px",
          borderRadius: "8px 8px 0 0",
        }}
      >
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: "#fff",
                borderRadius: "6px",
                border: "1px solid #fed7aa",
              }}
            >
              <Clock size={18} style={{ color: "#f59e0b" }} />
            </div>
            <h6
              style={{
                color: "#111827",
                fontWeight: "600",
                fontSize: "15px",
                margin: 0,
              }}
            >
              Order chờ nhận
            </h6>
          </div>
          <span
            style={{
              backgroundColor: "#fff",
              color: "#f59e0b",
              padding: "4px 12px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "700",
              border: "1px solid #fed7aa",
            }}
          >
            {orders.length}
          </span>
        </div>
      </div>

      {/* BODY */}
      <div
        className="card-body"
        style={{
          padding: "16px",
         maxHeight: "calc(100vh - 250px)",
          overflowY: "auto",
        }}
      >
        {orders.length === 0 ? (
  <div className="text-center py-5">
    <CheckCircle
      size={56}
      style={{ color: "#10b981", marginBottom: "12px" }}
    />
    <h6
      style={{
        color: "#111827",
        fontWeight: "600",
        fontSize: "16px",
        marginBottom: "4px",
      }}
    >
      Tuyệt vời!
    </h6>
    <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
      Không có order nào đang chờ nhận
    </p>
  </div>
) : (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
      gap: "16px",
    }}
  >
    {orders.map((o) => (
      <KitchenOrderCard
        key={o.orderId}
        order={o}
        actionLabel="Nhận làm"
        actionColor="#f59e0b"
        actionBg="#fef3c7"
        onAction={() => onTake(o.orderId)}
      />
    ))}
  </div>
)}
      </div>
    </div>
  );
};

export default WaitingOrders;