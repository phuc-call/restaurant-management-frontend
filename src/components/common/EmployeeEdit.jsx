import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployeeDetail, updateEmployee } from "../../service/userService";
import PageWrapper from "../../components/common/PageWrapper";
import {
  Mail,
  Phone,
  Briefcase,
  Calendar,
  MapPin,
  User,
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Eye,
  X,
  ZoomIn,
} from "lucide-react";

const API_BASE = "http://localhost:8080";
const DEFAULT_AVATAR = "/images/avatar-default.png";

const EmployeeEdit = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [originalData, setOriginalData] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  const [form, setForm] = useState({
    userName: "",
    phone: "",
    brithDay: "",
    position: "",
    address: {
      street: "",
      ward: "",
      district: "",
      city: "",
      country: "",
      note: "",
    },
  });

  // ===== LOAD DATA =====
  useEffect(() => {
    getEmployeeDetail(userId).then((res) => {
      const e = res.data;

      const formData = {
        userName: e.userName ?? "",
        phone: e.phone ?? "",
        brithDay: e.brithDay ? e.brithDay.substring(0, 10) : "",
        position: ["KITCHEN", "SERVICE", "COUNTER"].includes(e.position)
          ? e.position
          : "",
        address: {
          street: e.address?.street ?? "",
          ward: e.address?.ward ?? "",
          district: e.address?.district ?? "",
          city: e.address?.city ?? "",
          country: e.address?.country ?? "VN",
          note: e.address?.note ?? "",
        },
      };

      setForm(formData);
      setOriginalData(e); // Lưu dữ liệu gốc để so sánh
      
      // Set preview image từ avatar hiện tại
      if (e.imageDTO?.imageUrl) {
        setPreviewImage(`${API_BASE}${e.imageDTO.imageUrl}`);
      }

      setLoading(false);
    });
  }, [userId]);

  // ===== HANDLE FILE CHANGE =====
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Tạo preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  // ===== SUBMIT =====
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateEmployee(userId, form, file);
      alert("✅ Cập nhật nhân viên thành công");
      navigate(`/admin/EmployeeList/employeeDetail/${userId}`);
    } catch (err) {
      alert(err.response?.data?.message || "❌ Cập nhật thất bại");
    }
  };

  // ===== CHECK IF CHANGED =====
  const hasChanges = () => {
    if (!originalData) return false;
    
    return (
      form.userName !== (originalData.userName ?? "") ||
      form.phone !== (originalData.phone ?? "") ||
      form.brithDay !== (originalData.brithDay ? originalData.brithDay.substring(0, 10) : "") ||
      form.position !== (["KITCHEN", "SERVICE", "COUNTER"].includes(originalData.position) ? originalData.position : "") ||
      form.address.street !== (originalData.address?.street ?? "") ||
      form.address.ward !== (originalData.address?.ward ?? "") ||
      form.address.district !== (originalData.address?.district ?? "") ||
      form.address.city !== (originalData.address?.city ?? "") ||
      form.address.country !== (originalData.address?.country ?? "VN") ||
      form.address.note !== (originalData.address?.note ?? "") ||
      file !== null
    );
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <div className="text-center">
          <div
            className="spinner-border"
            style={{ color: "#10b981", width: "3rem", height: "3rem" }}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <div
            className="mt-3"
            style={{ color: "#6b7280", fontSize: "14px", fontWeight: "500" }}
          >
            Đang tải thông tin nhân viên...
          </div>
        </div>
      </div>
    );
  }

  return (
    <PageWrapper
      icon={User}
      title="Chỉnh sửa hồ sơ nhân viên"
      subtitle="Cập nhật thông tin chi tiết của nhân viên"
      headerActions={
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              backgroundColor: "#6b7280",
              color: "white",
              borderRadius: "8px",
              padding: "10px 20px",
              border: "none",
              fontWeight: "600",
            }}
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            <span>Hủy</span>
          </button>
        </div>
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* LEFT COLUMN - Preview & Image Upload */}
          <div className="col-lg-4">
            {/* Avatar Preview Card */}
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
                style={{
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  height: "120px",
                  borderRadius: "12px 12px 0 0",
                }}
              />

              <div className="card-body p-4" style={{ marginTop: "-60px" }}>
                {/* Avatar Preview */}
                <div className="text-center mb-3">
                  <div
                    style={{
                      width: "120px",
                      height: "120px",
                      margin: "0 auto",
                      borderRadius: "16px",
                      background: "white",
                      padding: "4px",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                      position: "relative",
                    }}
                  >
                    <img
                      src={previewImage || DEFAULT_AVATAR}
                      alt="Preview"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "12px",
                        display: "block",
                      }}
                    />
                    {previewImage && (
                      <button
                        type="button"
                        onClick={() => setShowImageModal(true)}
                        style={{
                          position: "absolute",
                          bottom: "-10px",
                          right: "-10px",
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: "#10b981",
                          border: "2px solid white",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                        }}
                      >
                        <ZoomIn size={16} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Upload Button */}
                <div className="mb-3">
                  <label
                    htmlFor="avatarUpload"
                    className="btn w-100 d-flex align-items-center justify-content-center gap-2"
                    style={{
                      backgroundColor: "#10b981",
                      color: "white",
                      borderRadius: "8px",
                      padding: "10px",
                      border: "none",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    <ImageIcon size={18} />
                    {file ? "Đổi ảnh khác" : "Tải ảnh lên"}
                  </label>
                  <input
                    id="avatarUpload"
                    type="file"
                    accept="image/*"
                    className="d-none"
                    onChange={handleFileChange}
                  />
                  {file && (
                    <div
                      className="mt-2 text-center"
                      style={{
                        fontSize: "12px",
                        color: "#10b981",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Đã chọn: {file.name}
                    </div>
                  )}
                </div>

                {/* Info Preview */}
                <div className="border-top pt-3">
                  <h6
                    style={{
                      color: "#111827",
                      fontWeight: "700",
                      fontSize: "14px",
                      marginBottom: "12px",
                    }}
                  >
                    Xem trước thông tin
                  </h6>

                  <div className="d-flex flex-column gap-2">
                    <div>
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "11px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        Họ tên
                      </div>
                      <div
                        style={{
                          color: "#111827",
                          fontSize: "13px",
                          fontWeight: "600",
                        }}
                      >
                        {form.userName || "Chưa nhập"}
                      </div>
                    </div>

                    <div>
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "11px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        Chức vụ
                      </div>
                      <div
                        style={{
                          color: "#111827",
                          fontSize: "13px",
                          fontWeight: "600",
                        }}
                      >
                        {form.position || "Chưa chọn"}
                      </div>
                    </div>

                    <div>
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "11px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        Số điện thoại
                      </div>
                      <div
                        style={{
                          color: "#111827",
                          fontSize: "13px",
                          fontWeight: "600",
                        }}
                      >
                        {form.phone || "Chưa nhập"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Changes Indicator */}
                {hasChanges() && (
                  <div
                    className="mt-3 p-2 rounded text-center"
                    style={{
                      backgroundColor: "#fef3c7",
                      border: "1px solid #fbbf24",
                    }}
                  >
                    <div
                      style={{
                        color: "#92400e",
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      ⚠️ Có thay đổi chưa lưu
                    </div>
                  </div>
                )}

                {/* Compare with Original */}
                {originalData && (
                  <div className="mt-3 pt-3 border-top">
                    <details>
                      <summary
                        style={{
                          cursor: "pointer",
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        Thông tin cũ
                      </summary>
                      <div
                        className="mt-2 p-2 rounded"
                        style={{
                          backgroundColor: "#f9fafb",
                          fontSize: "12px",
                          color: "#6b7280",
                        }}
                      >
                        <div>
                          <strong>Họ tên:</strong> {originalData.userName || "N/A"}
                        </div>
                        <div>
                          <strong>Chức vụ:</strong> {originalData.position || "N/A"}
                        </div>
                        <div>
                          <strong>SĐT:</strong> {originalData.phone || "N/A"}
                        </div>
                        <div>
                          <strong>Ngày sinh:</strong>{" "}
                          {originalData.brithDay || "N/A"}
                        </div>
                      </div>
                    </details>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Form Fields */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">
              {/* Basic Information Card */}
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
                    className="mb-0 d-flex align-items-center gap-2"
                    style={{
                      color: "#111827",
                      fontWeight: "700",
                      fontSize: "18px",
                    }}
                  >
                    <User size={20} style={{ color: "#10b981" }} />
                    Thông tin cơ bản
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        <User size={14} className="me-1" />
                        Họ và tên *
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập họ tên"
                        value={form.userName}
                        onChange={(e) =>
                          setForm({ ...form, userName: e.target.value })
                        }
                        required
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        <Phone size={14} className="me-1" />
                        Số điện thoại
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập số điện thoại"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        <Calendar size={14} className="me-1" />
                        Ngày sinh
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        value={form.brithDay}
                        onChange={(e) =>
                          setForm({ ...form, brithDay: e.target.value })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        <Briefcase size={14} className="me-1" />
                        Chức vụ
                      </label>
                      <select
                        className="form-select"
                        value={form.position}
                        onChange={(e) =>
                          setForm({ ...form, position: e.target.value })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      >
                        <option value="">-- Chọn chức vụ --</option>
                        <option value="KITCHEN">Bếp (KITCHEN)</option>
                        <option value="SERVICE">Phục vụ (SERVICE)</option>
                        <option value="COUNTER">Thu ngân (COUNTER)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Information Card */}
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
                    className="mb-0 d-flex align-items-center gap-2"
                    style={{
                      color: "#111827",
                      fontWeight: "700",
                      fontSize: "18px",
                    }}
                  >
                    <MapPin size={20} style={{ color: "#10b981" }} />
                    Địa chỉ liên hệ
                  </h5>
                </div>
                <div className="card-body p-4">
                  <div className="row g-3">
                    <div className="col-12">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Đường / Số nhà
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập tên đường, số nhà"
                        value={form.address.street}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, street: e.target.value },
                          })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Phường / Xã
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập phường/xã"
                        value={form.address.ward}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, ward: e.target.value },
                          })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Quận / Huyện
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập quận/huyện"
                        value={form.address.district}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, district: e.target.value },
                          })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Tỉnh / Thành phố
                      </label>
                      <input
                        className="form-control"
                        placeholder="Nhập tỉnh/thành phố"
                        value={form.address.city}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, city: e.target.value },
                          })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-md-6">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Quốc gia
                      </label>
                      <input
                        className="form-control"
                        placeholder="VN"
                        value={form.address.country}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, country: e.target.value },
                          })
                        }
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>

                    <div className="col-12">
                      <label
                        style={{
                          color: "#374151",
                          fontSize: "13px",
                          fontWeight: "600",
                          marginBottom: "8px",
                          display: "block",
                        }}
                      >
                        Ghi chú
                      </label>
                      <textarea
                        className="form-control"
                        placeholder="Thêm ghi chú về địa chỉ (tùy chọn)"
                        value={form.address.note}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: { ...form.address, note: e.target.value },
                          })
                        }
                        rows={3}
                        style={{
                          borderRadius: "8px",
                          border: "1px solid #d1d5db",
                          padding: "10px 14px",
                          fontSize: "14px",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn d-flex align-items-center gap-2 shadow-sm"
                  style={{
                    backgroundColor: "#6b7280",
                    color: "white",
                    borderRadius: "8px",
                    padding: "12px 24px",
                    border: "none",
                    fontWeight: "600",
                  }}
                  onClick={() => navigate(-1)}
                >
                  <X size={18} />
                  <span>Hủy bỏ</span>
                </button>
                <button
                  type="submit"
                  className="btn d-flex align-items-center gap-2 shadow-sm"
                  style={{
                    backgroundColor: "#10b981",
                    color: "white",
                    borderRadius: "8px",
                    padding: "12px 24px",
                    border: "none",
                    fontWeight: "600",
                  }}
                >
                  <Save size={18} />
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Image Zoom Modal */}
      {showImageModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setShowImageModal(false)}
        >
          <button
            onClick={() => setShowImageModal(false)}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "white",
              border: "none",
              color: "#111827",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <X size={20} />
          </button>
          <img
            src={previewImage}
            alt="Zoomed preview"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              objectFit: "contain",
              borderRadius: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </PageWrapper>
  );
};

export default EmployeeEdit;