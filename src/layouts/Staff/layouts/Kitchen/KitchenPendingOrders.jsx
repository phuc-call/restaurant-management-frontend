import React, { useEffect, useState, useMemo } from "react";
import { Spinner } from "react-bootstrap";
import {
  getMyKitchenOrders,
  finishOrder,
  finishOrderItem,
} from "../../../../service/kitchenService";

import PageWrapper from "../../../../components/common/PageWrapper";
import {
  ChefHat,
  Clock,
  CheckCircle,
  AlertCircle,
  Users,
  Flame,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import {
  connectKitchenRealtime,
  disconnectKitchenRealtime,
} from "../../../../service/websocketService";

// Đăng ký Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const KitchenPendingOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = connectKitchenRealtime((payload) => {
      const event = payload.event;
      const data = payload.data || payload; // fallback

      if (event === "ORDER_ASSIGNED") {
        fetchPendingOrders();
      }

      if (event === "ORDER_ITEM_DONE") {
        setOrders((prev) =>
          prev.map((order) =>
            order.orderId === data.orderId
              ? {
                  ...order,
                  items: order.items.map((item) =>
                    item.orderItemId === data.orderItemId
                      ? { ...item, status: "FINISH" }
                      : item,
                  ),
                }
              : order,
          ),
        );
      }

      if (event === "KITCHEN_DONE" || event === "ORDER_DONE") {
        setOrders((prev) => prev.filter((o) => o.orderId !== data.orderId));
      }
    });

    return () => {
      unsubscribe?.();
      disconnectKitchenRealtime();
    };
  }, []);
  
  const fetchPendingOrders = async () => {
    if (orders.length === 0) setLoading(true);
    try {
      const res = await getMyKitchenOrders();
      setOrders(res.data || []);
    } catch (err) {
      console.error("Lỗi load order:", err);
    } finally {
      setLoading(false);
    }
  };
  const handleDone = async (orderId) => {
    if (!window.confirm("Xác nhận DONE order này?")) return;
    try {
      await finishOrder(orderId);
      // ❌ không fetch lại
    } catch {
      alert("Không thể hoàn thành order");
    }
  };

  useEffect(() => {
    fetchPendingOrders(); // load ban đầu
  }, []);

  // Thống kê
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const totalItems = orders.reduce(
      (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
      0,
    );
    const totalStaff = new Set(orders.map((o) => o.kitchenStaffName)).size;

    return { totalOrders, totalItems, totalStaff };
  }, [orders]);

  // Dữ liệu biểu đồ cột - Số món theo bàn
  const chartData = useMemo(() => {
    if (orders.length === 0)
      return {
        labels: [],
        items: [],
      };

    const tableItems = {};
    orders.forEach((o) => {
      const itemCount = o.items.reduce((s, i) => s + i.quantity, 0);
      tableItems[o.tableName] = (tableItems[o.tableName] || 0) + itemCount;
    });

    const sortedTables = Object.entries(tableItems)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10); // Top 10 bàn

    return {
      labels: sortedTables.map(([name]) => name),
      items: sortedTables.map(([, count]) => count),
    };
  }, [orders]);

  const chartConfig = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Số Món",
        data: chartData.items,
        backgroundColor: "#ef4444",
        borderRadius: 4,
        barThickness: 32,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#111827",
        padding: 12,
        titleColor: "#fff",
        titleFont: {
          size: 13,
          weight: "600",
        },
        bodyColor: "#fff",
        bodyFont: {
          size: 12,
        },
        borderColor: "#ef4444",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: "500",
          },
          color: "#6b7280",
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#f3f4f6",
        },
        ticks: {
          font: {
            size: 11,
          },
          color: "#6b7280",
          stepSize: 1,
        },
      },
    },
  };

  if (loading) {
    return (
      <PageWrapper
        icon={Flame}
        title="Order đang PENDING"
        subtitle="Theo dõi và hoàn thành các order đang chờ"
      >
        <div className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" style={{ color: "#ef4444" }} />
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      icon={Flame}
      title="Order đang PENDING"
      subtitle="Theo dõi và hoàn thành các order đang chờ"
    >
      {/* ===== STATS CARDS ===== */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div
            className="card"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          >
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "#fef2f2",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                >
                  <AlertCircle size={22} style={{ color: "#ef4444" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      fontWeight: "500",
                      marginBottom: "2px",
                    }}
                  >
                    Orders Pending
                  </div>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#111827",
                      fontWeight: "700",
                    }}
                  >
                    {stats.totalOrders}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div
            className="card"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          >
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "#fff7ed",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                >
                  <ChefHat size={22} style={{ color: "#f59e0b" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      fontWeight: "500",
                      marginBottom: "2px",
                    }}
                  >
                    Món chờ nấu
                  </div>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#111827",
                      fontWeight: "700",
                    }}
                  >
                    {stats.totalItems}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div
            className="card"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          >
            <div className="card-body p-3">
              <div className="d-flex align-items-center">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "#eff6ff",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                >
                  <Users size={22} style={{ color: "#3b82f6" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      fontWeight: "500",
                      marginBottom: "2px",
                    }}
                  >
                    Nhân viên bếp
                  </div>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#111827",
                      fontWeight: "700",
                    }}
                  >
                    {stats.totalStaff}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      

      {/* ===== ORDER LIST - 2 COLUMNS ===== */}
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
            Không có order nào đang chờ
          </p>
        </div>
      ) : (
        <div className="row g-3">
          {orders.map((order) => (
            <div key={order.orderId} className="col-12 col-md-6">
              <div
                className="card"
                style={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              >
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h6
                        style={{
                          color: "#111827",
                          fontWeight: "600",
                          fontSize: "15px",
                          margin: "0 0 4px 0",
                        }}
                      >
                        {order.tableName}
                      </h6>
                      <p
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          margin: 0,
                        }}
                      >
                        Bill: {order.billCode}
                      </p>
                    </div>
                    <div
                      style={{
                        backgroundColor: "#fef2f2",
                        color: "#ef4444",
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "600",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Clock size={12} />
                      PENDING
                    </div>
                  </div>

                  <div
                    className="d-flex align-items-center mb-2"
                    style={{
                      backgroundColor: "#f9fafb",
                      padding: "6px 8px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      color: "#374151",
                    }}
                  >
                    <ChefHat
                      size={14}
                      style={{ color: "#6b7280", marginRight: "6px" }}
                    />
                    <span style={{ fontWeight: "500" }}>
                      {order.kitchenStaffName}
                    </span>
                  </div>

                  {order.noteOrder && (
                    <div
                      style={{
                        backgroundColor: "#fffbeb",
                        padding: "6px 8px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#92400e",
                        marginBottom: "8px",
                        borderLeft: "2px solid #f59e0b",
                      }}
                    >
                      {order.noteOrder}
                    </div>
                  )}

                  <div
                    style={{
                      backgroundColor: "#f9fafb",
                      padding: "8px",
                      borderRadius: "6px",
                      marginBottom: "10px",
                    }}
                  >
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="d-flex align-items-center justify-content-between"
                        style={{
                          padding: "6px 0",
                          borderBottom:
                            idx < order.items.length - 1
                              ? "1px solid #e5e7eb"
                              : "none",
                          gap: "8px",
                        }}
                      >
                        {/* Tên món */}
                        <span
                          style={{
                            color: "#374151",
                            fontSize: "13px",
                            fontWeight: "500",
                            flex: 1,
                          }}
                        >
                          {item.menuName}
                        </span>

                        <span
                          style={{
                            color: "#374151",
                            fontSize: "13px",
                            fontWeight: "500",
                            flex: 1,
                          }}
                        >
                          {item.noteOrder}
                        </span>

                        {/* Số lượng */}
                        <span
                          style={{
                            color: "#ef4444",
                            fontSize: "13px",
                            fontWeight: "600",
                            minWidth: "40px",
                            textAlign: "right",
                          }}
                        >
                          × {item.quantity}
                        </span>

                        <span
                          style={{
                            color: "#ef4444",
                            fontSize: "13px",
                            fontWeight: "600",
                            minWidth: "40px",
                            textAlign: "right",
                          }}
                        >
                          {item.nameTable || ""}
                        </span>

                        {/* Trạng thái */}
                        <span
                          style={{
                            color: "#6b7280",
                            fontSize: "12px",
                            minWidth: "70px",
                            textAlign: "center",
                          }}
                        >
                          {item.status}
                        </span>

                        {/* ✅ NÚT XONG MÓN */}
                        {item.status !== "FINISH" && (
                          <button
                            onClick={async () => {
                              if (
                                !window.confirm("Xác nhận hoàn thành món này?")
                              )
                                return;
                              try {
                                await finishOrderItem(item.orderItemId);
                              } catch {
                                alert("Không thể hoàn thành món");
                              }
                            }}
                            style={{
                              background: "#10b981",
                              color: "white",
                              border: "none",
                              borderRadius: "6px",
                              padding: "4px 8px",
                              fontSize: "12px",
                              fontWeight: "600",
                              cursor: "pointer",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Xong món
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleDone(order.orderId)}
                    className="w-100"
                    style={{
                      padding: "8px",
                      backgroundColor: "#10b981",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      fontWeight: "600",
                      fontSize: "13px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                    }}
                  >
                    <CheckCircle size={16} />
                    Hoàn thành
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        
      )}
      {/* ===== BIỂU ĐỒ CỘT ===== */}
      {orders.length > 0 && (
        <div
          className="card mb-4"
          style={{
            backgroundColor: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        >
          <div className="card-body p-3">
            <div className="mb-3">
              <h6
                style={{
                  color: "#111827",
                  fontWeight: "600",
                  fontSize: "15px",
                  margin: 0,
                }}
              >
                Số món chờ theo bàn
              </h6>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "12px",
                  margin: "4px 0 0 0",
                }}
              >
                Top 10 bàn có nhiều món đang chờ nhất
              </p>
            </div>

            <div style={{ height: "240px" }}>
              <Bar data={chartConfig} options={chartOptions} />
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default KitchenPendingOrders;
