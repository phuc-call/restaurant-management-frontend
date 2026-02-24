// ============================================
// 2. TableList.jsx - Card Layout Version
// ============================================
import React, { useEffect, useState } from "react";
import { fetchTables, fetchHiddenTables, deleteTable } from "../../service/tableService";
import { Modal, Button, Spinner } from "react-bootstrap";
import CONFIG from "../../config";
import PageWrapper from "../../components/common/PageWrapper";
import FloorTableMap from "../../components/common/FloorTableMap";
import { hideTable, showTable } from "../../service/tableService";
import ToastMessage from "../../service/ToastMessage";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";


import {
  connectTableRealtime,
  disconnectTableRealtime,
} from "../../service/websocketService";





import {
  QrCode,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Users,
  Hash,
} from "lucide-react";

export default function TableList() {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [pageNumber, setPageNumber] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [showQr, setShowQr] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [viewMode, setViewMode] = useState("ACTIVE");
  const navigate = useNavigate();

  // ACTIVE | INACTIVE

  const [showFloorMap, setShowFloorMap] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });


  const loadData = async () => {
    try {
      setLoading(true);
      let res;

      // 👉 BÀN ĐÃ ẨN
      if (viewMode === "INACTIVE") {
        res = await fetchHiddenTables({
          pageNumber,
          pageSize: 6,
        });
      }
      // 👉 BÀN ĐANG HOẠT ĐỘNG
      else {
        res = await fetchTables({
          pageNumber,
          pageSize: 6,
          status: statusFilter || null,
        });
      }

      setTables(res.data.contents || []);
      setTotalPage(res.data.totalPage || 1);

    } catch (err) {
      console.error("Fetch tables error:", err);
      setTables([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    connectTableRealtime((payload) => {
      const { event, data } = payload;

      // ========= ẨN BÀN =========
      if (event === "TABLE_HIDDEN") {
        setTables((prev) => {
          // đang xem bàn hoạt động → remove
          if (viewMode === "ACTIVE") {
            return prev.filter(t => t.tableId !== data.tableId);
          }

          // đang xem bàn đã ẩn → add
          if (viewMode === "INACTIVE") {
            return [data, ...prev];
          }

          return prev;
        });
      }

      // ========= BỎ ẨN =========
      if (event === "TABLE_SHOWN") {
        setTables((prev) => {
          // đang xem bàn ẩn → remove
          if (viewMode === "INACTIVE") {
            return prev.filter(t => t.tableId !== data.tableId);
          }

          // đang xem bàn hoạt động → add
          if (viewMode === "ACTIVE") {
            return [data, ...prev];
          }

          return prev;
        });
      }
      // ========= CẬP NHẬT THÔNG TIN BÀN =========
      if (event === "TABLE_UPDATED") {
        setTables(prev =>
          prev.map(t =>
            t.tableId === data.tableId
              ? { ...t, ...data }
              : t
          )
        );
      }

    });

    return () => disconnectTableRealtime();
  }, [viewMode]);





  useEffect(() => {
    loadData();
  }, [pageNumber, statusFilter, viewMode]);


  const getStatusConfig = (status) => {
    const configs = {
      INACTIVE: {
        bgClass: "bg-dark bg-opacity-10",
        textClass: "text-dark",
        borderClass: "border-dark",
        label: "Đã ẩn",
      },

      AVAILABLE: {
        bgClass: "bg-success bg-opacity-10",
        textClass: "text-success",
        borderClass: "border-success",
        label: "Bàn trống",
      },
      ORDERING: {
        bgClass: "bg-warning bg-opacity-10",
        textClass: "text-warning",
        borderClass: "border-warning",
        label: "Đang gọi món",
      },
      OCCUPIED: {
        bgClass: "bg-danger bg-opacity-10",
        textClass: "text-danger",
        borderClass: "border-danger",
        label: "Có khách",
      },
    };
    return configs[status] || {
      bgClass: "bg-secondary bg-opacity-10",
      textClass: "text-secondary",
      borderClass: "border-secondary",
      label: status,
    };
  };

  if (loading) {
    return (
      <PageWrapper
        icon={LayoutGrid}
        title="Quản lý bàn ăn"
        subtitle="Danh sách và trạng thái bàn hiện tại"
      >
        <div className="d-flex justify-content-center align-items-center py-5">
          <Spinner animation="border" style={{ color: "#10b981" }} />
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      icon={LayoutGrid}
      title="Quản lý bàn ăn"
      subtitle="Danh sách và trạng thái bàn hiện tại"
      headerActions={
        <div className="d-flex gap-2">
          <button
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              backgroundColor: "#10b981",
              color: "white",
              borderRadius: "8px",
              padding: "10px 20px"
            }}
            onClick={() => setShowFloorMap(true)}
          >
            <LayoutGrid size={18} />
            <span>Sơ đồ bàn</span>
          </button>

          {/* ✅ NÚT THÊM BÀN */}
          <button
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              borderRadius: "8px",
              padding: "10px 20px"
            }}
            onClick={() => navigate("/admin/tables/create")}
          >
            <Plus size={18} />
            <span>Thêm bàn</span>
          </button>
        </div>
      }

      toolbar={
        <div className="row g-3 align-items-center">
          {/* BÊN TRÁI: FILTER */}
          <div className="col-12 col-md-6">
            <div className="input-group">
              <span
                className="input-group-text border-end-0"
                style={{ backgroundColor: "white", color: "#6b7280" }}
              >
                <Filter size={18} />
              </span>
              <select
                className="form-select border-start-0 ps-0 fw-medium"
                value={statusFilter}
                disabled={viewMode === "INACTIVE"} // 👈 xem bàn ẩn thì khoá filter
                onChange={(e) => {
                  setPageNumber(0);
                  setStatusFilter(e.target.value);
                }}
                style={{
                  backgroundColor: "white",
                  color: "#374151",
                  boxShadow: "none",
                }}
              >
                <option value="">Tất cả trạng thái</option>
                <option value="AVAILABLE">Bàn trống</option>
                <option value="ORDERING">Đang gọi món</option>
                <option value="OCCUPIED">Có khách</option>
              </select>
            </div>
          </div>

          {/* BÊN PHẢI: CHẾ ĐỘ XEM */}
          <div className="col-12 col-md-6 text-md-end">
            <div className="btn-group">
              <button
                className={`btn ${viewMode === "ACTIVE"
                  ? "btn-success"
                  : "btn-outline-secondary"
                  }`}
                onClick={() => {
                  setViewMode("ACTIVE");
                  setStatusFilter("");
                }}
              >
                Bàn hoạt động
              </button>

              <button
                className={`btn ${viewMode === "INACTIVE"
                  ? "btn-secondary"
                  : "btn-outline-secondary"
                  }`}
                onClick={() => {
                  setViewMode("INACTIVE");
                  setStatusFilter("INACTIVE");
                }}
              >
                Bàn đã ẩn
              </button>
            </div>
          </div>
        </div>
      }

      footer={
        <div className="d-flex justify-content-between align-items-center">
          <div style={{ color: "#6b7280", fontSize: "14px" }}>
            Hiển thị trang{" "}
            <span style={{ fontWeight: "600", color: "#111827" }}>
              {pageNumber + 1}
            </span>{" "}
            trên tổng số{" "}
            <span style={{ fontWeight: "600", color: "#111827" }}>
              {totalPage}
            </span>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn d-flex align-items-center px-3"
              disabled={pageNumber === 0}
              onClick={() => setPageNumber(pageNumber - 1)}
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
              disabled={pageNumber + 1 >= totalPage}
              onClick={() => setPageNumber(pageNumber + 1)}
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
      }
    >
      {/* CARD GRID LAYOUT */}
      {tables.length === 0 ? (
        <div className="text-center py-5">
          <LayoutGrid size={64} style={{ color: "#e5e7eb", marginBottom: "16px" }} />
          <p style={{ color: "#6b7280", fontSize: "16px" }}>
            Không tìm thấy dữ liệu bàn nào
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {tables.map((t) => {
            const statusConfig = getStatusConfig(t.status);
            return (
              <div key={t.tableId} className="col-12 col-sm-6 col-lg-4">
                <div
                  className="card h-100 shadow-sm position-relative"
                  style={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
                  }}
                >
                  {/* Status Badge - Top Right */}
                  <div className="position-absolute top-0 end-0 m-3">
                    <span
                      className={`badge ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}
                      style={{
                        border: "1px solid",
                        borderRadius: "20px",
                        padding: "6px 14px",
                        fontSize: "11px",
                        fontWeight: "600",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {statusConfig.label}
                    </span>
                  </div>

                  <div className="card-body p-4">
                    {/* Table Icon & Name */}
                    <div className="d-flex align-items-start mb-3">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center me-3"
                        style={{
                          width: "48px",
                          height: "48px",
                          backgroundColor: "#f0fdf4",
                          border: "2px solid #10b981",
                        }}
                      >
                        <LayoutGrid size={24} style={{ color: "#10b981" }} />
                      </div>
                      <div className="flex-grow-1">
                        <h5
                          className="mb-1"
                          style={{
                            color: "#111827",
                            fontWeight: "700",
                            fontSize: "18px",
                          }}
                        >
                          {t.tableName}
                        </h5>
                        <p
                          className="mb-0"
                          style={{
                            color: "#6b7280",
                            fontSize: "13px",
                          }}
                        >
                          ID: #{t.tableId}
                        </p>
                      </div>
                    </div>

                    {/* Table Details */}
                    <div className="mb-4">
                      <div className="row g-2">
                        <div className="col-6">
                          <div
                            className="p-2 rounded"
                            style={{ backgroundColor: "#f9fafb" }}
                          >
                            <div className="d-flex align-items-center gap-2">
                              <Hash size={16} style={{ color: "#10b981" }} />
                              <div>
                                <div
                                  style={{
                                    fontSize: "11px",
                                    color: "#6b7280",
                                    textTransform: "uppercase",
                                    fontWeight: "600",
                                  }}
                                >
                                  Số bàn
                                </div>
                                <div
                                  style={{
                                    fontSize: "14px",
                                    color: "#111827",
                                    fontWeight: "600",
                                  }}
                                >
                                  {t.numberTable}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div
                            className="p-2 rounded"
                            style={{ backgroundColor: "#f9fafb" }}
                          >
                            <div className="d-flex align-items-center gap-2">
                              <Users size={16} style={{ color: "#10b981" }} />
                              <div>
                                <div
                                  style={{
                                    fontSize: "11px",
                                    color: "#6b7280",
                                    textTransform: "uppercase",
                                    fontWeight: "600",
                                  }}
                                >
                                  Sức chứa
                                </div>
                                <div
                                  style={{
                                    fontSize: "14px",
                                    color: "#111827",
                                    fontWeight: "600",
                                  }}
                                >
                                  {t.seatCount} ghế
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2">
                        <div
                          className="p-2 rounded text-center"
                          style={{ backgroundColor: "#f9fafb" }}
                        >
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#6b7280",
                              textTransform: "uppercase",
                              fontWeight: "600",
                              marginBottom: "2px",
                            }}
                          >
                            Loại bàn
                          </div>
                          <div
                            style={{
                              fontSize: "13px",
                              color: "#374151",
                              fontWeight: "600",
                            }}
                          >
                            {t.tableTypeId}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* QR Button */}
                    {/* ACTIONS */}
                    <div className="d-flex justify-content-between align-items-center mt-3">

                      {/* QR CHỈ DÙNG CHO BÀN HOẠT ĐỘNG */}
                      {viewMode === "ACTIVE" && (
                        <button
                          className="btn d-flex align-items-center gap-2"
                          onClick={() => {
                            setSelectedTable(t);
                            setShowQr(true);
                          }}
                          style={{
                            backgroundColor: "#111827",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            padding: "8px 14px",
                            fontWeight: "600",
                            fontSize: "13px",
                          }}
                        >
                          <QrCode size={16} />
                          <span>Xem mã QR</span>
                        </button>
                      )}

                      {/* ACTIVE → ẨN BÀN */}
                      {viewMode === "ACTIVE" && t.status === "AVAILABLE" && (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={async () => {
                            if (!window.confirm(`Ẩn ${t.tableName}?`)) return;

                            try {
                              await hideTable(t.tableId);

                            } catch (err) {
                              setToast({
                                show: true,
                                message:
                                  err.response?.data?.message ||
                                  "Không thể ẩn bàn, vui lòng thử lại",
                                variant: "danger",
                              });
                            }
                          }}

                        >
                          Ẩn bàn
                        </button>

                      )}
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => navigate(`/admin/tables/${t.tableId}/edit`)}
                      >
                        Thông tin
                      </button>


                      {/* INACTIVE → BỎ ẨN + XÓA */}
                      {viewMode === "INACTIVE" && (
                        <div className="d-flex gap-2">
                          {/* BỎ ẨN */}
                          <button
                            className="btn btn-outline-success btn-sm"
                            onClick={async () => {
                              if (!window.confirm(`Bỏ ẩn ${t.tableName}?`)) return;

                              try {
                                await showTable(t.tableId);
                              } catch (err) {
                                setToast({
                                  show: true,
                                  message:
                                    err.response?.data?.message ||
                                    "Không thể bỏ ẩn bàn",
                                  variant: "danger",
                                });
                              }
                            }}
                          >
                            Bỏ ẩn
                          </button>

                          {/* ❌ XÓA BÀN */}
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={async () => {
                              if (
                                !window.confirm(
                                  `⚠️ XÓA VĨNH VIỄN ${t.tableName}?\nHành động này không thể hoàn tác!`
                                )
                              )
                                return;

                              try {
                                await deleteTable(t.tableId);

                                // ❗ chỉ xóa khỏi UI hiện tại
                                setTables(prev =>
                                  prev.filter(tb => tb.tableId !== t.tableId)
                                );

                                setToast({
                                  show: true,
                                  message: "Xóa bàn thành công",
                                  variant: "success",
                                });
                              } catch (err) {
                                setToast({
                                  show: true,
                                  message:
                                    err.response?.data?.message ||
                                    "Không thể xóa bàn",
                                  variant: "danger",
                                });
                              }
                            }}
                          >
                            Xóa
                          </button>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* QR MODAL */}
      <Modal
        show={showQr}
        onHide={() => setShowQr(false)}
        centered
        contentClassName="border-0 shadow-lg"
        style={{ borderRadius: "16px" }}
      >
        <Modal.Header
          closeButton
          className="border-0 pb-0"
          style={{ backgroundColor: "white" }}
        ></Modal.Header>
        <Modal.Body
          className="text-center pt-0 pb-5 px-5"
          style={{ backgroundColor: "white" }}
        >
          <div className="mb-4">
            <h4
              className="mb-1"
              style={{ color: "#111827", fontWeight: "700" }}
            >
              Quét mã QR
            </h4>
            <p style={{ color: "#6b7280", marginBottom: 0 }}>
              Bàn:{" "}
              <span style={{ color: "#10b981", fontWeight: "700" }}>
                {selectedTable?.tableName}
              </span>
            </p>
          </div>

          <div
            className="p-3 border rounded d-inline-block mb-3"
            style={{
              backgroundColor: "#f9fafb",
              borderColor: "#e5e7eb",
              borderRadius: "12px",
            }}
          >
            {selectedTable && (
              <img
                src={`${CONFIG.API_BASE_URL}/public/tables/${selectedTable.tableId}/qr`}
                alt="QR Code"
                style={{ width: 220, height: 220, objectFit: "contain" }}
              />
            )}
          </div>
          <p
            className="mb-0"
            style={{ color: "#6b7280", fontSize: "14px", lineHeight: "1.6" }}
          >
            Sử dụng điện thoại của khách hàng để quét mã này <br />
            và truy cập vào Menu gọi món.
          </p>

          <div className="d-grid mt-4">
            <Button
              className="py-2"
              onClick={() => setShowQr(false)}
              style={{
                backgroundColor: "#10b981",
                border: "none",
                borderRadius: "25px",
                fontWeight: "600",
              }}
            >
              Đóng
            </Button>
          </div>
        </Modal.Body>
      </Modal>
      <FloorTableMap
        show={showFloorMap}
        onClose={() => setShowFloorMap(false)}
      />
      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() =>
          setToast((prev) => ({ ...prev, show: false }))
        }
      />

    </PageWrapper>
  );
}