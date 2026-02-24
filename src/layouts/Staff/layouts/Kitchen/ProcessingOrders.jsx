import React from "react";
import KitchenOrderCard from "./KitchenOrderCard";
import { ChefHat, CheckCircle } from "lucide-react";

const ProcessingOrders = ({ data, onFinish, onFinishItem }) => {
  const kitchens = Object.entries(data);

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
          backgroundColor: "#eff6ff",
          borderBottom: "1px solid #bfdbfe",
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
                border: "1px solid #bfdbfe",
              }}
            >
              <ChefHat size={18} style={{ color: "#3b82f6" }} />
            </div>
            <h6
              style={{
                color: "#111827",
                fontWeight: "600",
                fontSize: "15px",
                margin: 0,
              }}
            >
              Đang xử lý
            </h6>
          </div>
          <span
            style={{
              backgroundColor: "#fff",
              color: "#3b82f6",
              padding: "4px 12px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "700",
              border: "1px solid #bfdbfe",
            }}
          >
            {kitchens.reduce((sum, [, orders]) => sum + orders.length, 0)}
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
        {kitchens.length === 0 ? (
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
              Chưa có order nào
            </h6>
            <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
              Các order đang xử lý sẽ hiển thị ở đây
            </p>
          </div>
        ) : (
          kitchens.map(([kitchenName, orders]) => (
            <div key={kitchenName} className="mb-4">
              {/* Kitchen Staff Header */}
              <div
                className="d-flex align-items-center gap-2 mb-3"
                style={{
                  padding: "10px 12px",
                  backgroundColor: "#f9fafb",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "28px",
                    height: "28px",
                    backgroundColor: "#3b82f6",
                    borderRadius: "6px",
                  }}
                >
                  <ChefHat size={16} style={{ color: "#fff" }} />
                </div>
                <h6
                  style={{
                    color: "#111827",
                    fontWeight: "600",
                    fontSize: "14px",
                    margin: 0,
                    flex: 1,
                  }}
                >
                  {kitchenName}
                </h6>
                <span
                  style={{
                    backgroundColor: "#dbeafe",
                    color: "#1e40af",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "11px",
                    fontWeight: "700",
                  }}
                >
                  {orders.length} order
                </span>
              </div>

              {/* Orders for this kitchen staff */}
              <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "16px",
  }}
>
  {orders.map((o) => (
    <KitchenOrderCard
      key={o.orderId}
      order={o}
      actionLabel="Hoàn thành"
      actionColor="#10b981"
      actionBg="#dcfce7"
      onFinishItem={onFinishItem}
      onFinishOrder={onFinish}
    />
  ))}
</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProcessingOrders;
