import React, { useEffect, useMemo, useState } from "react";
import { Card, Form, Row, Col, Badge, Spinner } from "react-bootstrap";
import { getKitchenOrderHistory } from "../../../../service/kitchenService";
import PageWrapper from "../../../../components/common/PageWrapper";
import ExportExcelButton from "./ExportExcelButton";
import {
  ChefHat,
  Calendar,
  TrendingUp,
  Clock,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  BarChart3,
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

// Đăng ký các thành phần Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const KitchenWorkHistory = () => {
  const [page, setPage] = useState(0);
  const size = 10;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // ngày được chọn
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10) // yyyy-mm-dd
  );

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getKitchenOrderHistory(page, size);
      setData(res.data);
    } catch (err) {
      console.error("Load kitchen history error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page]);

  // ===== FILTER THEO NGÀY (FRONTEND) =====
  const filteredOrders = useMemo(() => {
    if (!data) return [];
    return data.content.filter((o) => o.createdAt.startsWith(selectedDate));
  }, [data, selectedDate]);

  // ===== THỐNG KÊ =====
  const stats = useMemo(() => {
    if (filteredOrders.length === 0)
      return {
        totalOrders: 0,
        totalItems: 0,
        startTime: null,
        endTime: null,
      };

    const totalOrders = filteredOrders.length;
    const totalItems = filteredOrders.reduce(
      (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
      0
    );

    const times = filteredOrders
      .map((o) => new Date(o.createdAt))
      .sort((a, b) => a - b);

    return {
      totalOrders,
      totalItems,
      startTime: times[0],
      endTime: times[times.length - 1],
    };
  }, [filteredOrders]);

  // ===== BIỂU ĐỒ CỘT - 4 NGÀY GẦN NHẤT =====
  const chartData = useMemo(() => {
    if (!data) return { labels: [], orders: [], items: [] };

    const last4Days = [];
    const today = new Date();

    for (let i = 3; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().slice(0, 10);

      const dayOrders = data.content.filter((o) =>
        o.createdAt.startsWith(dateStr)
      );

      const totalItems = dayOrders.reduce(
        (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
        0
      );

      last4Days.push({
        date: dateStr,
        label: date.toLocaleDateString("vi-VN", {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
        }),
        orders: dayOrders.length,
        items: totalItems,
      });
    }

    return {
      labels: last4Days.map((d) => d.label),
      orders: last4Days.map((d) => d.orders),
      items: last4Days.map((d) => d.items),
      dates: last4Days.map((d) => d.date),
    };
  }, [data]);

  // Cấu hình Chart.js
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          font: {
            size: 12,
            weight: "600",
          },
          color: "#374151",
          usePointStyle: true,
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: "rgba(17, 24, 39, 0.95)",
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
        borderColor: "#10b981",
        borderWidth: 1,
        displayColors: true,
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || "";
            if (label) {
              label += ": ";
            }
            label += context.parsed.y;
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
            weight: "500",
          },
          color: "#6b7280",
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#e5e7eb",
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 12,
          },
          color: "#6b7280",
          stepSize: 1,
        },
      },
    },
    onClick: (event, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        setSelectedDate(chartData.dates[index]);
      }
    },
  };

  const chartDataConfig = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Số Orders",
        data: chartData.orders,
        backgroundColor: "#10b981",
        borderColor: "#10b981",
        borderWidth: 0,
        borderRadius: 6,
        barThickness: 40,
      },
      {
        label: "Số Món",
        data: chartData.items,
        backgroundColor: "#3b82f6",
        borderColor: "#3b82f6",
        borderWidth: 0,
        borderRadius: 6,
        barThickness: 40,
      },
    ],
  };

  if (loading) {
    return (
      <PageWrapper
        icon={ChefHat}
        title="Lịch sử làm việc của bếp"
        subtitle="Theo dõi hiệu suất và sản lượng bếp"
      >
        <div className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" style={{ color: "#10b981" }} />
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      icon={ChefHat}
      title="Lịch sử làm việc của bếp"
      subtitle="Theo dõi hiệu suất và sản lượng bếp"
      toolbar={
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="input-group">
              <span
                className="input-group-text border-end-0"
                style={{ backgroundColor: "white", color: "#6b7280" }}
              >
                <Calendar size={18} />
              </span>
              <input
                type="date"
                className="form-control border-start-0 ps-0 fw-medium"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{
                  backgroundColor: "white",
                  color: "#374151",
                  boxShadow: "none",
                }}
              />
            </div>
          </div>
           <div className="col-12 col-md-4 d-flex align-items-end">
      <ExportExcelButton
        fromDate={selectedDate}
        toDate={selectedDate}
        fileName={`lich_su_bep_${selectedDate}`}
      />
    </div>
        </div>
      }
      footer={
        data && (
          <div className="d-flex justify-content-between align-items-center">
            <div style={{ color: "#6b7280", fontSize: "14px" }}>
              Hiển thị trang{" "}
              <span style={{ fontWeight: "600", color: "#111827" }}>
                {page + 1}
              </span>{" "}
              trên tổng số{" "}
              <span style={{ fontWeight: "600", color: "#111827" }}>
                {data.totalPages}
              </span>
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
                  borderRadius: "6px",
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
                  borderRadius: "6px",
                }}
              >
                Sau <ChevronRight size={16} className="ms-1" />
              </button>
            </div>
          </div>
        )
      }
    >
      {/* ===== BIỂU ĐỒ CỘT - 4 NGÀY GẦN NHẤT ===== */}
      <div
        className="card shadow-sm mb-4"
        style={{
          backgroundColor: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
        }}
      >
        <div className="card-body p-4">
          <div className="d-flex align-items-center mb-4">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center me-3"
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "#f0fdf4",
                border: "2px solid #10b981",
              }}
            >
              <BarChart3 size={24} style={{ color: "#10b981" }} />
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
                Thống kê 4 ngày gần nhất
              </h5>
              <p
                className="mb-0"
                style={{
                  color: "#6b7280",
                  fontSize: "13px",
                }}
              >
                So sánh số lượng orders và món ăn theo ngày
              </p>
            </div>
          </div>

          {/* CHART */}
          <div style={{ height: "280px" }}>
            <Bar data={chartDataConfig} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* ===== STATS CARDS ===== */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div
            className="card h-100 shadow-sm"
            style={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#eff6ff",
                    border: "2px solid #3b82f6",
                  }}
                >
                  <ShoppingBag size={24} style={{ color: "#3b82f6" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#6b7280",
                      fontWeight: "600",
                      textTransform: "uppercase",
                    }}
                  >
                    Tổng Order
                  </div>
                  <h3
                    className="mb-0"
                    style={{
                      color: "#111827",
                      fontWeight: "700",
                      fontSize: "32px",
                    }}
                  >
                    {stats.totalOrders}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div
            className="card h-100 shadow-sm"
            style={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#f0fdf4",
                    border: "2px solid #10b981",
                  }}
                >
                  <ChefHat size={24} style={{ color: "#10b981" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#6b7280",
                      fontWeight: "600",
                      textTransform: "uppercase",
                    }}
                  >
                    Món đã nấu
                  </div>
                  <h3
                    className="mb-0"
                    style={{
                      color: "#111827",
                      fontWeight: "700",
                      fontSize: "32px",
                    }}
                  >
                    {stats.totalItems}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div
            className="card h-100 shadow-sm"
            style={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
            }}
          >
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#fef3c7",
                    border: "2px solid #f59e0b",
                  }}
                >
                  <Clock size={24} style={{ color: "#f59e0b" }} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#6b7280",
                      fontWeight: "600",
                      textTransform: "uppercase",
                    }}
                  >
                    Thời gian làm việc
                  </div>
                  <div
                    style={{
                      color: "#111827",
                      fontWeight: "600",
                      fontSize: "14px",
                      lineHeight: "1.4",
                    }}
                  >
                    {stats.startTime
                      ? `${stats.startTime.toLocaleTimeString("vi-VN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })} – ${stats.endTime.toLocaleTimeString("vi-VN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}`
                      : "Chưa có dữ liệu"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== ORDER LIST - 2 COLUMNS ===== */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-5">
          <ChefHat size={64} style={{ color: "#e5e7eb", marginBottom: "16px" }} />
          <p style={{ color: "#6b7280", fontSize: "16px" }}>
            Không có order nào trong ngày {selectedDate}
          </p>
        </div>
      ) : (
        <div className="row g-3">
          {filteredOrders.map((o) => (
            <div key={o.orderId} className="col-12 col-md-6">
              <div
                className="card shadow-sm h-100"
                style={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
                }}
              >
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h6
                        className="mb-1"
                        style={{
                          color: "#111827",
                          fontWeight: "700",
                          fontSize: "16px",
                        }}
                      >
                        {o.billCode}
                      </h6>
                      <p
                        className="mb-0"
                        style={{
                          color: "#6b7280",
                          fontSize: "13px",
                        }}
                      >
                        {o.tableName}
                      </p>
                    </div>
                    <Badge
                      bg="success"
                      style={{
                        backgroundColor: "#10b981",
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      {new Date(o.createdAt).toLocaleTimeString("vi-VN")}
                    </Badge>
                  </div>

                  {o.noteOrder && (
                    <div
                      className="mb-2 p-2 rounded"
                      style={{
                        backgroundColor: "#f9fafb",
                        fontSize: "13px",
                        color: "#6b7280",
                      }}
                    >
                      📝 {o.noteOrder}
                    </div>
                  )}

                  <div
                    className="p-2 rounded"
                    style={{ backgroundColor: "#f9fafb" }}
                  >
                    {o.items.map((i, idx) => (
                      <div
                        key={idx}
                        className="d-flex justify-content-between py-1"
                        style={{
                          borderBottom:
                            idx < o.items.length - 1
                              ? "1px solid #e5e7eb"
                              : "none",
                        }}
                      >
                        <span
                          style={{
                            color: "#374151",
                            fontSize: "14px",
                            fontWeight: "500",
                          }}
                        >
                          {i.menuName}
                        </span>
                        <span
                          style={{
                            color: "#10b981",
                            fontSize: "14px",
                            fontWeight: "700",
                          }}
                        >
                          × {i.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageWrapper>
  );
};

export default KitchenWorkHistory;