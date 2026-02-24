import React, { useEffect, useState } from "react";
import { getDoneOrdersOfKitchen } from "../../../../service/kitchenService";
import { CheckCircle, ChevronLeft, ChevronRight, Receipt, UtensilsCrossed, StickyNote, AlertCircle } from "lucide-react";

const KitchenDoneOrders = () => {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const size = 5;

  const loadData = async (p = page) => {
    try {
      setLoading(true);
      const res = await getDoneOrdersOfKitchen(p, size);
      setData(res.data);
    } catch (e) {
      console.error("Load DONE orders failed", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  return (
    <>
      {/* SECTION HEADER */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center"
            style={{
              width: "36px",
              height: "36px",
              background: "#dcfce7",
              borderRadius: "8px",
            }}
          >
            <CheckCircle size={20} color="#10b981" />
          </div>
          <div>
            <h5
              className="mb-0"
              style={{
                color: "#111827",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              Món đã làm
            </h5>
            <p
              className="mb-0"
              style={{
                color: "#6b7280",
                fontSize: "12px",
              }}
            >
              24 giờ gần nhất
            </p>
          </div>
        </div>

        {data && data.totalElements > 0 && (
          <span
            className="badge"
            style={{
              background: "#dcfce7",
              color: "#10b981",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            {data.totalElements} món
          </span>
        )}
      </div>

      {/* ORDERS LIST */}
      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border"
            style={{ color: "#10b981" }}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : !data || data.content.length === 0 ? (
        <div className="text-center py-5">
          <AlertCircle
            size={48}
            style={{ color: "#d1d5db", marginBottom: "12px" }}
          />
          <p
            className="mb-0"
            style={{
              color: "#9ca3af",
              fontSize: "14px",
            }}
          >
            Chưa có món hoàn thành trong 24h qua
          </p>
        </div>
      ) : (
        <>
          <div className="row g-3">
            {data.content.map((o) => (
              <div key={o.orderId} className="col-12 col-md-6 col-lg-4">
                <div
                  className="shadow-sm h-100"
                  style={{
                    background: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {/* CARD HEADER */}
                  <div
                    style={{
                      padding: "16px",
                      background: "#dcfce7",
                      borderBottom: "1px solid #10b981",
                    }}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          width: "32px",
                          height: "32px",
                          background: "white",
                          borderRadius: "8px",
                        }}
                      >
                        <Receipt size={16} style={{ color: "#10b981" }} />
                      </div>
                      <div className="flex-grow-1">
                        <h6
                          className="mb-0"
                          style={{
                            color: "#065f46",
                            fontWeight: "700",
                            fontSize: "15px",
                          }}
                        >
                          {o.billCode}
                        </h6>
                        <p
                          className="mb-0"
                          style={{
                            color: "#059669",
                            fontSize: "12px",
                          }}
                        >
                          {o.tableName}
                        </p>
                      </div>
                      <CheckCircle size={20} style={{ color: "#10b981" }} />
                    </div>

                    {/* NOTE */}
                    {o.noteOrder && (
                      <div
                        className="d-flex align-items-start gap-2 mt-2 p-2"
                        style={{
                          background: "white",
                          borderRadius: "6px",
                          border: "1px solid #10b981",
                        }}
                      >
                        <StickyNote
                          size={14}
                          style={{ color: "#10b981", marginTop: "2px" }}
                        />
                        <p
                          className="mb-0"
                          style={{
                            color: "#065f46",
                            fontSize: "12px",
                            lineHeight: "1.5",
                          }}
                        >
                          {o.noteOrder}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CARD BODY - ITEMS */}
                  <div style={{ padding: "16px" }}>
                    {o.items.map((i, idx) => (
                      <div
                        key={idx}
                        className="d-flex align-items-center gap-2 mb-2"
                        style={{
                          padding: "8px 10px",
                          background: "#f9fafb",
                          borderRadius: "6px",
                          border: "1px solid #e5e7eb",
                        }}
                      >
                        <UtensilsCrossed size={14} style={{ color: "#10b981" }} />
                        <span
                          style={{
                            color: "#374151",
                            fontSize: "13px",
                            fontWeight: "500",
                            flex: 1,
                          }}
                        >
                          {i.menuName}
                        </span>
                        <span
                          style={{
                            color: "#374151",
                            fontSize: "13px",
                            fontWeight: "500",
                            flex: 1,
                          }}
                        >
                          {i.tableName}
                        </span>
                        <span
                          style={{
                            color: "#6b7280",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          ×{i.quantity}
                        </span>
                        <span
                          style={{
                            color: "#374151",
                            fontSize: "13px",
                            fontWeight: "500",
                            flex: 1,
                          }}
                        >
                          {i.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {data.totalPages > 1 && (
            <div className="d-flex justify-content-between align-items-center mt-4 pt-3" style={{ borderTop: "1px solid #e5e7eb" }}>
              <div style={{ color: "#6b7280", fontSize: "14px" }}>
                Trang{" "}
                <span style={{ fontWeight: "600", color: "#111827" }}>
                  {page + 1}
                </span>{" "}
                / {data.totalPages}
              </div>
              <div className="d-flex gap-2">
                <button
                  className="btn d-flex align-items-center px-3"
                  disabled={data.first}
                  onClick={() => setPage(page - 1)}
                  style={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    color: "#374151",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  <ChevronLeft size={16} className="me-1" /> Trước
                </button>
                <button
                  className="btn d-flex align-items-center px-3"
                  disabled={data.last}
                  onClick={() => setPage(page + 1)}
                  style={{
                    backgroundColor: "#10b981",
                    border: "none",
                    color: "white",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  Sau <ChevronRight size={16} className="ms-1" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default KitchenDoneOrders;