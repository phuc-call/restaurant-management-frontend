import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CONFIG from "../../config";
import PageWrapper from "../../components/common/PageWrapper";
import { Plus, Hash, Users, Type, Layers, ArrowLeft } from "lucide-react";
import ToastMessage from "../../service/ToastMessage";

export default function CreateMultipleTables() {
  const navigate = useNavigate();

  const [floor, setFloor] = useState("FLOOR_1");
  const [form, setForm] = useState({
    quantity: 1,
    startNumber: 1,
    tableNamePrefix: "Bàn",
    seatCount: 4,
    tableTypeId: 1,
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "success",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await axios.post(
        `${CONFIG.API_BASE_URL}/admin/tables/multiple`,
        form,
        {
          params: { floor },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setToast({
        show: true,
        message: "Tạo bàn thành công!",
        variant: "success",
      });

      setTimeout(() => {
        navigate("/admin/tables");
      }, 1500);
    } catch (err) {
      setToast({
        show: true,
        message: err.response?.data?.message || "Lỗi tạo bàn, vui lòng thử lại",
        variant: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  // Preview bàn sẽ được tạo
  const getPreviewTables = () => {
    const tables = [];
    for (let i = 0; i < Math.min(form.quantity, 5); i++) {
      tables.push({
        name: `${form.tableNamePrefix} ${parseInt(form.startNumber) + i}`,
        number: parseInt(form.startNumber) + i,
      });
    }
    return tables;
  };

  return (
    <PageWrapper
      icon={Plus}
      title="Thêm nhiều bàn"
      subtitle="Tạo nhiều bàn cùng lúc với cấu hình giống nhau"
      headerActions={
        <button
          className="btn d-flex align-items-center gap-2 shadow-sm"
          style={{
            backgroundColor: "#6b7280",
            color: "white",
            borderRadius: "8px",
            padding: "10px 20px",
          }}
          onClick={() => navigate("/admin/tables")}
        >
          <ArrowLeft size={18} />
          <span>Quay lại</span>
        </button>
      }
    >
      <div className="row g-4">
        {/* FORM BÊN TRÁI */}
        <div className="col-lg-8">
          <div
            className="card shadow-sm"
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              backgroundColor: "white",
            }}
          >
            <div
              className="card-header"
              style={{
                backgroundColor: "#f9fafb",
                borderBottom: "1px solid #e5e7eb",
                padding: "20px",
              }}
            >
              <h5
                className="mb-0"
                style={{
                  color: "#111827",
                  fontWeight: "700",
                  fontSize: "18px",
                }}
              >
                Thông tin cấu hình
              </h5>
            </div>

            <div className="card-body p-4">
              {/* TẦNG */}
              <div className="mb-4">
                <label
                  className="form-label d-flex align-items-center gap-2 mb-2"
                  style={{
                    color: "#374151",
                    fontWeight: "600",
                    fontSize: "14px",
                  }}
                >
                  <Layers size={18} style={{ color: "#10b981" }} />
                  Tầng
                </label>
                <select
                  className="form-select"
                  value={floor}
                  onChange={(e) => setFloor(e.target.value)}
                  style={{
                    borderColor: "#e5e7eb",
                    borderRadius: "8px",
                    padding: "10px 14px",
                  }}
                >
                  <option value="FLOOR_1">Tầng 1</option>
                  <option value="FLOOR_2">Tầng 2</option>
                  <option value="FLOOR_3">Tầng 3</option>
                  <option value="FLOOR_4">Tầng 4</option>
                </select>
              </div>

              <div className="row g-3">
                {/* SỐ LƯỢNG */}
                <div className="col-md-6">
                  <label
                    className="form-label d-flex align-items-center gap-2 mb-2"
                    style={{
                      color: "#374151",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    <Hash size={18} style={{ color: "#10b981" }} />
                    Số lượng bàn
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    className="form-control"
                    value={form.quantity}
                    onChange={handleChange}
                    min="1"
                    max="100"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Tối đa 100 bàn</small>
                </div>

                {/* SỐ BẮT ĐẦU */}
                <div className="col-md-6">
                  <label
                    className="form-label d-flex align-items-center gap-2 mb-2"
                    style={{
                      color: "#374151",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    <Hash size={18} style={{ color: "#10b981" }} />
                    Số bắt đầu
                  </label>
                  <input
                    type="number"
                    name="startNumber"
                    className="form-control"
                    value={form.startNumber}
                    onChange={handleChange}
                    min="1"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Số thứ tự bàn đầu tiên</small>
                </div>

                {/* TIỀN TỐ TÊN BÀN */}
                <div className="col-md-6">
                  <label
                    className="form-label d-flex align-items-center gap-2 mb-2"
                    style={{
                      color: "#374151",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    <Type size={18} style={{ color: "#10b981" }} />
                    Tiền tố tên bàn
                  </label>
                  <input
                    name="tableNamePrefix"
                    className="form-control"
                    value={form.tableNamePrefix}
                    onChange={handleChange}
                    placeholder="VD: Bàn, Table, B"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Ví dụ: "Bàn 1", "Table 1"</small>
                </div>

                {/* SỐ GHẾ */}
                <div className="col-md-6">
                  <label
                    className="form-label d-flex align-items-center gap-2 mb-2"
                    style={{
                      color: "#374151",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    <Users size={18} style={{ color: "#10b981" }} />
                    Số ghế mỗi bàn
                  </label>
                  <input
                    type="number"
                    name="seatCount"
                    className="form-control"
                    value={form.seatCount}
                    onChange={handleChange}
                    min="1"
                    max="20"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Sức chứa của mỗi bàn</small>
                </div>

                {/* LOẠI BÀN */}
                <div className="col-md-6">
                  <label
                    className="form-label d-flex align-items-center gap-2 mb-2"
                    style={{
                      color: "#374151",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    <Layers size={18} style={{ color: "#10b981" }} />
                    Loại bàn
                  </label>
                  <input
                    type="number"
                    name="tableTypeId"
                    className="form-control"
                    value={form.tableTypeId}
                    onChange={handleChange}
                    min="1"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">ID loại bàn</small>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="mt-4 pt-3 border-top d-flex gap-2">
                <button
                  className="btn d-flex align-items-center gap-2 px-4"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{
                    backgroundColor: "#10b981",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 24px",
                    fontWeight: "600",
                  }}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      <span>Đang tạo...</span>
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      <span>Tạo {form.quantity} bàn</span>
                    </>
                  )}
                </button>

                <button
                  className="btn d-flex align-items-center gap-2"
                  onClick={() => navigate("/admin/tables")}
                  disabled={loading}
                  style={{
                    backgroundColor: "white",
                    color: "#374151",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "10px 24px",
                    fontWeight: "600",
                  }}
                >
                  Hủy
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* PREVIEW BÊN PHẢI */}
        <div className="col-lg-4">
          <div
            className="card shadow-sm sticky-top"
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              backgroundColor: "white",
              top: "20px",
            }}
          >
            <div
              className="card-header"
              style={{
                backgroundColor: "#f0fdf4",
                borderBottom: "1px solid #10b981",
                padding: "20px",
              }}
            >
              <h5
                className="mb-0"
                style={{
                  color: "#111827",
                  fontWeight: "700",
                  fontSize: "18px",
                }}
              >
                📋 Xem trước
              </h5>
            </div>

            <div className="card-body p-4">
              <div
                className="mb-3 p-3 rounded"
                style={{ backgroundColor: "#f9fafb" }}
              >
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>
                    Tầng:
                  </span>
                  <span
                    style={{
                      color: "#111827",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {floor.replace("FLOOR_", "Tầng ")}
                  </span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>
                    Số lượng:
                  </span>
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#10b981",
                      color: "white",
                      fontSize: "13px",
                    }}
                  >
                    {form.quantity} bàn
                  </span>
                </div>
                <div className="d-flex justify-content-between">
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>
                    Sức chứa:
                  </span>
                  <span
                    style={{
                      color: "#111827",
                      fontWeight: "600",
                      fontSize: "14px",
                    }}
                  >
                    {form.seatCount} ghế/bàn
                  </span>
                </div>
              </div>

              <div className="mb-2">
                <small
                  style={{
                    color: "#6b7280",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    fontWeight: "600",
                  }}
                >
                  Danh sách bàn sẽ tạo:
                </small>
              </div>

              <div className="d-flex flex-column gap-2">
                {getPreviewTables().map((table, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded d-flex align-items-center gap-2"
                    style={{
                      backgroundColor: "#f0fdf4",
                      border: "1px solid #10b981",
                    }}
                  >
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "32px",
                        height: "32px",
                        backgroundColor: "#10b981",
                        color: "white",
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      {table.number}
                    </div>
                    <span
                      style={{
                        color: "#111827",
                        fontSize: "14px",
                        fontWeight: "600",
                      }}
                    >
                      {table.name}
                    </span>
                  </div>
                ))}
                {form.quantity > 5 && (
                  <div
                    className="text-center p-2"
                    style={{ color: "#6b7280", fontSize: "13px" }}
                  >
                    ... và {form.quantity - 5} bàn khác
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}  
      />
    </PageWrapper>
  );
}