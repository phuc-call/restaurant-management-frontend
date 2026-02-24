import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import CONFIG from "../../config";
import PageWrapper from "../../components/common/PageWrapper";
import { Edit, Hash, Users, Type, Layers, ArrowLeft } from "lucide-react";
import ToastMessage from "../../service/ToastMessage";

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export default function TableEdit() {
  const { tableId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "success",
  });

  const [form, setForm] = useState({
    tableName: "",
    numberTable: "",
    seatCount: "",
    floor: "FLOOR_1",
    tableTypeId: "",
  });

  // Load thông tin bàn
  useEffect(() => {
    axios
      .get(`${CONFIG.API_BASE_URL}/admin/tables/${tableId}`, authHeader())
      .then((res) => {
        const t = res.data;
        setForm({
          tableName: t.tableName,
          numberTable: t.numberTable,
          seatCount: t.seatCount,
          floor: t.floor,
          tableTypeId: t.tableTypeId,
        });
      })
      .catch(() => {
        setToast({
          show: true,
          message: "Không tải được thông tin bàn",
          variant: "danger",
        });
      })
      .finally(() => setLoading(false));
  }, [tableId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await axios.put(
        `${CONFIG.API_BASE_URL}/admin/tables/${tableId}`,
        form,
        authHeader()
      );

      setToast({
        show: true,
        message: "Cập nhật bàn thành công!",
        variant: "success",
      });

      setTimeout(() => {
        navigate("/admin/tables");
      }, 1500);
    } catch (err) {
      setToast({
        show: true,
        message:
          err.response?.data?.message || "Lỗi cập nhật bàn, vui lòng thử lại",
        variant: "danger",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
      </div>
    );
  }

  return (
    <PageWrapper
      icon={Edit}
      title="Cập nhật thông tin bàn"
      subtitle="Chỉnh sửa thông tin chi tiết của bàn"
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
                Thông tin bàn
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
                  name="floor"
                  value={form.floor}
                  onChange={handleChange}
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
                {/* TÊN BÀN */}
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
                    Tên bàn
                  </label>
                  <input
                    name="tableName"
                    className="form-control"
                    value={form.tableName}
                    onChange={handleChange}
                    placeholder="VD: Bàn 1, Table VIP"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Tên hiển thị của bàn</small>
                </div>

                {/* SỐ BÀN */}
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
                    Số bàn
                  </label>
                  <input
                    type="number"
                    name="numberTable"
                    className="form-control"
                    value={form.numberTable}
                    onChange={handleChange}
                    min="1"
                    style={{
                      borderColor: "#e5e7eb",
                      borderRadius: "8px",
                      padding: "10px 14px",
                    }}
                  />
                  <small className="text-muted">Số thứ tự của bàn</small>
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
                    Số ghế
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
                  <small className="text-muted">Sức chứa của bàn</small>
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
                  disabled={submitting}
                  style={{
                    backgroundColor: "#10b981",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px 24px",
                    fontWeight: "600",
                  }}
                >
                  {submitting ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      <span>Đang cập nhật...</span>
                    </>
                  ) : (
                    <>
                      <Edit size={18} />
                      <span>Cập nhật</span>
                    </>
                  )}
                </button>

                <button
                  className="btn d-flex align-items-center gap-2"
                  onClick={() => navigate("/admin/tables")}
                  disabled={submitting}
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
                    {(form.floor || "").replace("FLOOR_", "Tầng ")}

                  </span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span style={{ color: "#6b7280", fontSize: "14px" }}>
                    Số bàn:
                  </span>
                  <span
                    className="badge"
                    style={{
                      backgroundColor: "#10b981",
                      color: "white",
                      fontSize: "13px",
                    }}
                  >
                    #{form.numberTable}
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
                    {form.seatCount} ghế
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
                  Kết quả sau khi cập nhật:
                </small>
              </div>

              <div
                className="p-3 rounded"
                style={{
                  backgroundColor: "#f0fdf4",
                  border: "1px solid #10b981",
                }}
              >
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "48px",
                      height: "48px",
                      backgroundColor: "#10b981",
                      color: "white",
                      fontSize: "16px",
                      fontWeight: "700",
                    }}
                  >
                    {form.numberTable}
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#111827",
                        fontSize: "16px",
                        fontWeight: "700",
                      }}
                    >
                      {form.tableName || "Chưa có tên"}
                    </div>
                    <div style={{ color: "#6b7280", fontSize: "13px" }}>
                     {(form.floor || "").replace("FLOOR_", "Tầng ")}

                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2 flex-wrap">
                  <span
                    className="badge d-flex align-items-center gap-1"
                    style={{
                      backgroundColor: "#dcfce7",
                      color: "#166534",
                      fontSize: "12px",
                      padding: "6px 12px",
                    }}
                  >
                    <Users size={14} />
                    {form.seatCount} ghế
                  </span>
                  <span
                    className="badge d-flex align-items-center gap-1"
                    style={{
                      backgroundColor: "#dbeafe",
                      color: "#1e40af",
                      fontSize: "12px",
                      padding: "6px 12px",
                    }}
                  >
                    <Layers size={14} />
                    Loại {form.tableTypeId}
                  </span>
                </div>
              </div>

              <div
                className="mt-3 p-2 rounded"
                style={{
                  backgroundColor: "#fef3c7",
                  border: "1px solid #fbbf24",
                }}
              >
                <small style={{ color: "#92400e", fontSize: "12px" }}>
                  💡 Thay đổi sẽ được áp dụng ngay sau khi cập nhật
                </small>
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