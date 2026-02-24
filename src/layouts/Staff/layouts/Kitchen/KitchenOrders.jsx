import React, { useEffect, useState, useMemo } from "react";
import WaitingOrders from "./WaitingOrders";
import ProcessingOrders from "./ProcessingOrders";
import ToastMessage from "../../../../service/ToastMessage";
import PageWrapper from "../../../../components/common/PageWrapper";
import {
  connectKitchenRealtime,
  disconnectKitchenRealtime,
} from "../../../../service/websocketService";
import {
  getWaitingOrders,
  getProcessingOrders,
  takeOrder,
  finishOrder,
  finishOrderItem,
} from "../../../../service/kitchenService";
import {
  Clock,
  ChefHat,
  CheckCircle,
  UtensilsCrossed,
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const KitchenOrders = () => {
  const [waitingOrders, setWaitingOrders] = useState([]);
  const [processingOrders, setProcessingOrders] = useState({});
  const [toast, setToast] = useState({ show: false, message: "" });
  const [activeTab, setActiveTab] = useState("processing");

  const showError = (msg) => setToast({ show: true, message: msg });

  const reloadWaiting = async () => {
    const res = await getWaitingOrders();
    setWaitingOrders(res.data);
  };

  const reloadProcessing = async () => {
    const res = await getProcessingOrders();
    setProcessingOrders(res.data);
  };

  useEffect(() => {
    reloadWaiting();
    reloadProcessing();

    connectKitchenRealtime(async (payload) => {
      if (payload.event === "ORDER_ASSIGNED") {
        reloadWaiting(); // order biến mất khỏi WAITING
        reloadProcessing(); // order xuất hiện ở PENDING
      }

      if (payload.event === "NEW_WAITING_ORDER") {
        reloadWaiting();
      }

      if (payload.event === "ORDER_TAKEN") {
        reloadWaiting();
        reloadProcessing();
      }

      // 🔥 XONG 1 MÓN → update UI NGAY
      if (payload.event === "ORDER_ITEM_PROGRESS") {
        reloadProcessing(); // đủ dùng, an toàn
      }

      // 🔥 XONG CẢ ORDER
      if (
        payload.event === "ORDER_ITEM_DONE" ||
        payload.event === "KITCHEN_DONE"
      ) {
        reloadProcessing();
        reloadWaiting();
      }
    });

    return () => disconnectKitchenRealtime();
  }, []);

  const handleTake = async (orderId) => {
    try {
      await takeOrder(orderId);
    } catch (e) {
      showError(e.response?.data?.message);
    }
  };
  const handleFinishItem = async (orderItemId) => {
    try {
      await finishOrderItem(orderItemId);
    } catch (e) {
      showError(e.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  const handleFinish = async (orderId) => {
    try {
      await finishOrder(orderId);
    } catch (e) {
      showError(e.response?.data?.message);
    }
  };

  // Tính toán thống kê
  const stats = useMemo(() => {
    const waitingCount = waitingOrders.length;
    const processingCount = Object.values(processingOrders).reduce(
      (sum, orders) => sum + orders.length,
      0,
    );
    const totalItems =
      waitingOrders.reduce(
        (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
        0,
      ) +
      Object.values(processingOrders).reduce(
        (sum, orders) =>
          sum +
          orders.reduce(
            (s, o) => s + o.items.reduce((si, i) => si + i.quantity, 0),
            0,
          ),
        0,
      );

    return { waitingCount, processingCount, totalItems };
  }, [waitingOrders, processingOrders]);

  // Dữ liệu biểu đồ - Số order theo nhân viên bếp
  const chartData = useMemo(() => {
    const staffOrders = {};

    Object.entries(processingOrders).forEach(([kitchenName, orders]) => {
      staffOrders[kitchenName] = orders.length;
    });

    const sortedStaff = Object.entries(staffOrders).sort((a, b) => b[1] - a[1]);

    return {
      labels: sortedStaff.map(([name]) => name),
      orders: sortedStaff.map(([, count]) => count),
    };
  }, [processingOrders]);

  const chartConfig = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Số Order",
        data: chartData.orders,
        backgroundColor: "#f59e0b",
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
        borderColor: "#f59e0b",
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

  return (
    <PageWrapper
      icon={Flame}
      title="Quản lý Order Bếp"
      subtitle="Nhận và xử lý các order từ nhà hàng"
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
                    backgroundColor: "#fff7ed",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                >
                  <Clock size={22} style={{ color: "#f59e0b" }} />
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
                    Order chờ nhận
                  </div>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#111827",
                      fontWeight: "700",
                    }}
                  >
                    {stats.waitingCount}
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
                  <ChefHat size={22} style={{ color: "#3b82f6" }} />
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
                    Đang xử lý
                  </div>
                  <div
                    style={{
                      fontSize: "24px",
                      color: "#111827",
                      fontWeight: "700",
                    }}
                  >
                    {stats.processingCount}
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
                    backgroundColor: "#ecfdf5",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                >
                  <UtensilsCrossed size={22} style={{ color: "#10b981" }} />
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
                    Tổng món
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
      </div>

      {/* ===== 2 COLUMN LAYOUT ===== */}
      {/* ===== TAB SWITCH ===== */}
      <div className="mb-3 d-flex gap-2">
        <button
          onClick={() => setActiveTab("processing")}
          className="btn"
          style={{
            backgroundColor: activeTab === "processing" ? "#3b82f6" : "#f3f4f6",
            color: activeTab === "processing" ? "#fff" : "#374151",
            fontWeight: "600",
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          Đang xử lý ({stats.processingCount})
        </button>

        <button
          onClick={() => setActiveTab("waiting")}
          className="btn"
          style={{
            backgroundColor: activeTab === "waiting" ? "#f59e0b" : "#f3f4f6",
            color: activeTab === "waiting" ? "#fff" : "#374151",
            fontWeight: "600",
            padding: "10px 18px",
            borderRadius: "8px",
            border: "none",
          }}
        >
          Order chờ nhận ({stats.waitingCount})
        </button>
      </div>

      {/* ===== TAB CONTENT ===== */}
      <div style={{ minHeight: "75vh" }}>
        {activeTab === "processing" && (
          <ProcessingOrders
            data={processingOrders}
            onFinish={handleFinish}
            onFinishItem={handleFinishItem}
          />
        )}

        {activeTab === "waiting" && (
          <WaitingOrders orders={waitingOrders} onTake={handleTake} />
        )}
      </div>
      {/* ===== BIỂU ĐỒ CỘT ===== */}
      {chartData.labels.length > 0 && (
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
                Số order theo nhân viên bếp
              </h6>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "12px",
                  margin: "4px 0 0 0",
                }}
              >
                Phân bổ công việc hiện tại
              </p>
            </div>

            <div style={{ height: "240px" }}>
              <Bar data={chartConfig} options={chartOptions} />
            </div>
          </div>
        </div>
      )}

      <ToastMessage
        show={toast.show}
        message={toast.message}
        onClose={() => setToast({ show: false, message: "" })}
      />
    </PageWrapper>
  );
};

export default KitchenOrders;
