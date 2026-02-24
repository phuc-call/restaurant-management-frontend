import React from "react";
import {
  Receipt,
  StickyNote,
  UtensilsCrossed,
  CheckCircle,
} from "lucide-react";


const KitchenOrderCard = ({
  order,
    onFinishItem,   // 👈 xong món
  onFinishOrder,  // 👈 xong order
  actionLabel,
  actionColor = "#10b981",
  actionBg = "#dcfce7",
  onAction,
  disabled,
  onError,
}) => {


  return (
    <div
      className="mb-3"
      style={{
        backgroundColor: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      {/* CARD HEADER */}
      <div
        style={{
          padding: "12px",
          backgroundColor: "#f9fafb",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: "#ecfdf5",
                borderRadius: "6px",
              }}
            >
              <Receipt size={16} style={{ color: "#10b981" }} />
            </div>
            <div>
              <h6
                style={{
                  color: "#111827",
                  fontWeight: "600",
                  fontSize: "14px",
                  margin: "0 0 2px 0",
                }}
              >
                {order.billCode}
              </h6>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "12px",
                  margin: 0,
                }}
              >
                {order.tableName}
              </p>
            </div>
          </div>
        </div>

        {/* ORDER NOTE */}
        {order.noteOrder && (
          <div
            className="d-flex align-items-start gap-2 mt-2"
            style={{
              backgroundColor: "#fffbeb",
              padding: "8px",
              borderRadius: "6px",
              borderLeft: "3px solid #f59e0b",
            }}
          >
            <StickyNote
              size={14}
              style={{ color: "#f59e0b", marginTop: "2px", flexShrink: 0 }}
            />
            <p
              style={{
                color: "#92400e",
                fontSize: "12px",
                margin: 0,
                lineHeight: "1.5",
              }}
            >
              {order.noteOrder}
            </p>
          </div>
        )}
      </div>

      {/* CARD BODY - ITEMS */}
      <div style={{ padding: "12px" }}>
        {order.items.map((item, idx) => (
          <div
            key={item.orderItemId}
            style={{
              backgroundColor: "#f9fafb",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: idx < order.items.length - 1 ? "8px" : 0,
            }}
          >
            {/* ITEM INFO ROW */}
            <div
              className="d-flex align-items-center gap-2 mb-2"
              style={{ flexWrap: "wrap" }}
            >
              <UtensilsCrossed
                size={14}
                style={{ color: "#10b981", flexShrink: 0 }}
              />

              {/* TÊN MÓN */}
              <div style={{ flex: "1 1 auto", minWidth: "120px" }}>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  {item.menuName}
                </div>
              </div>

              {/* SỐ LƯỢNG */}
              <span
                style={{
                  backgroundColor: "#ecfdf5",
                  color: "#047857",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "3px 8px",
                  borderRadius: "999px",
                  flexShrink: 0,
                }}
              >
                × {item.quantity}
              </span>

              {/* TRẠNG THÁI */}
              <span
                style={{
                  backgroundColor: "#e0e7ff",
                  color: "#3730a3",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "3px 8px",
                  borderRadius: "999px",
                  flexShrink: 0,
                }}
              >
                {item.status}
              </span>
            </div>

            {/* ITEM NOTE */}
            {item.noteOrder && (
              <div
                style={{
                  marginBottom: "8px",
                  padding: "6px 8px",
                  backgroundColor: "#fffbeb",
                  borderLeft: "2px solid #f59e0b",
                  borderRadius: "4px",
                  fontSize: "12px",
                  color: "#92400e",
                  lineHeight: "1.4",
                }}
              >
                📝 {item.noteOrder}
              </div>
            )}

            {/* XONG MÓN BUTTON */}
            {item.status !== "FINISH" && (
              <button
               onClick={() => onFinishItem(item.orderItemId)}
                className="w-100"
                style={{
                  backgroundColor: "#10b981",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  fontSize: "12px",
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "4px",
                  cursor: "pointer",
                }}
              >
                <CheckCircle size={14} />
                Xong món
              </button>
            )}
          </div>
        ))}
      </div>

      {/* CARD FOOTER - MAIN ACTION */}
      {onAction && (
        <div
          style={{
            padding: "12px",
            backgroundColor: "#f9fafb",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <button
            className="w-100"
            disabled={disabled}
            onClick={() => onFinishOrder(order.orderId)}
            style={{
              backgroundColor: actionBg,
              color: actionColor,
              border: `1px solid ${actionColor}`,
              borderRadius: "6px",
              padding: "8px",
              fontWeight: "600",
              fontSize: "13px",
              cursor: disabled ? "not-allowed" : "pointer",
              opacity: disabled ? 0.6 : 1,
            }}
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default KitchenOrderCard;