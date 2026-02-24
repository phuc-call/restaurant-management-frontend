import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployeeDetail } from "../../service/userService";
import PageWrapper from "../../components/common/PageWrapper";

import {
  connectUserRealtime,
  disconnectUserRealtime,
} from "../../service/websocketService";


import {
  Mail,
  Phone,
  Briefcase,
  Calendar,
  MapPin,
  Clock,
  User,
  ArrowLeft,
  Edit,
  Shield,
} from "lucide-react";


const API_BASE = "http://localhost:8080";
const DEFAULT_AVATAR = "/images/avatar-default.png";

const EmployeeDetail = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  
useEffect(() => {
  connectUserRealtime((payload) => {
    const { event, data } = payload;

    if (event === "EMPLOYEE_UPDATED" && data.userId === Number(userId)) {
      setEmployee(data); // 🔥 update UI realtime
    }
  });

  return () => disconnectUserRealtime();
}, [userId]);


  useEffect(() => {
    if (userId) {
      getEmployeeDetail(userId).then((res) => {
        setEmployee(res.data);
      });
    }
  }, [userId]);

  if (!employee) {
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

  const avatarUrl = employee.imageDTO?.imageUrl
    ? `${API_BASE}${employee.imageDTO.imageUrl}`
    : DEFAULT_AVATAR;

  return (
    <PageWrapper
      icon={User}
      title="Hồ sơ nhân viên"
      subtitle="Thông tin chi tiết của nhân viên"
      headerActions={
        <div className="d-flex gap-2">
          <button
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              backgroundColor: "#10b981",
              color: "white",
              borderRadius: "8px",
              padding: "10px 20px",
              border: "none",
              fontWeight: "600",
            }}
            onClick={() => navigate(`/admin/employees/edit/${userId}`)}
          >
            <Edit size={18} />
            <span>Chỉnh sửa</span>
          </button>
          <button
            className="btn d-flex align-items-center gap-2 shadow-sm"
            style={{
              backgroundColor: "#6b7280",
              color: "white",
              borderRadius: "8px",
              padding: "10px 20px",
              border: "none",
              fontWeight: "600",
            }}
            onClick={() => navigate("/admin/EmployeeList")}
          >
            <ArrowLeft size={18} />
            <span>Quay lại</span>
          </button>
        </div>
      }
    >
      <div className="row g-4">
        {/* LEFT COLUMN - Profile Card */}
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
            {/* Header with gradient */}
            <div
              style={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                height: "120px",
                borderRadius: "12px 12px 0 0",
              }}
            />

            <div className="card-body p-4" style={{ marginTop: "-60px" }}>
              {/* Avatar */}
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
                  }}
                >
                  <img
                    src={avatarUrl}
                    alt={employee.userName}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "12px",
                      display: "block",
                    }}
                  />
                </div>
              </div>

              {/* Name */}
              <h4
                className="text-center mb-2"
                style={{
                  color: "#111827",
                  fontWeight: "700",
                  fontSize: "20px",
                }}
              >
                {employee.userName}
              </h4>

              {/* Position */}
              <div className="text-center mb-3">
                <span
                  className="d-inline-flex align-items-center gap-1 px-3 py-2"
                  style={{
                    background: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
                    color: "#065f46",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  <Briefcase size={14} />
                  {employee.position || "Chưa phân công"}
                </span>
              </div>

              {/* Roles */}
              <div className="mb-4 pb-4 border-bottom">
                <div
                  className="mb-2"
                  style={{
                    color: "#6b7280",
                    fontSize: "12px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  Vai trò
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {employee.roleNames.map((role, index) => (
                    <span
                      key={index}
                      className="badge d-flex align-items-center gap-1"
                      style={{
                        background: "#10b981",
                        color: "white",
                        padding: "6px 12px",
                        fontSize: "12px",
                        fontWeight: "600",
                      }}
                    >
                      <Shield size={12} />
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Info */}
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: "#dbeafe",
                    }}
                  >
                    <Mail size={16} style={{ color: "#1e40af" }} />
                  </div>
                  <div className="flex-grow-1" style={{ minWidth: 0 }}>
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "11px",
                        fontWeight: "600",
                        textTransform: "uppercase",
                      }}
                    >
                      Email
                    </div>
                    <div
                      className="text-truncate"
                      style={{
                        color: "#111827",
                        fontSize: "13px",
                        fontWeight: "500",
                      }}
                    >
                      {employee.email}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: "#d1fae5",
                    }}
                  >
                    <Phone size={16} style={{ color: "#065f46" }} />
                  </div>
                  <div className="flex-grow-1">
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
                        fontWeight: "500",
                      }}
                    >
                      {employee.phone || "Chưa cập nhật"}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: "#fef3c7",
                    }}
                  >
                    <Calendar size={16} style={{ color: "#92400e" }} />
                  </div>
                  <div className="flex-grow-1">
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "11px",
                        fontWeight: "600",
                        textTransform: "uppercase",
                      }}
                    >
                      Ngày sinh
                    </div>
                    <div
                      style={{
                        color: "#111827",
                        fontSize: "13px",
                        fontWeight: "500",
                      }}
                    >
                      {employee.brithDay || "Chưa cập nhật"}
                    </div>
                  </div>
                </div>
              </div>

              {/* User ID Badge */}
              <div className="mt-4 pt-4 border-top text-center">
                <div style={{ color: "#6b7280", fontSize: "12px" }}>
                  User ID:{" "}
                  <span
                    style={{
                      fontWeight: "700",
                      color: "#10b981",
                      fontFamily: "monospace",
                    }}
                  >
                    #{employee.userId}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Details */}
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-4">
            {/* Work Information Card */}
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
                  <Briefcase size={20} style={{ color: "#10b981" }} />
                  Thông tin công việc
                </h5>
              </div>
              <div className="card-body p-4">
                <div className="row g-4">
                  <div className="col-md-6">
                    <div
                      className="p-3 rounded"
                      style={{
                        backgroundColor: "#f9fafb",
                        border: "1px solid #e5e7eb",
                      }}
                    >
                      <div
                        className="d-flex align-items-center gap-2 mb-2"
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        <Briefcase size={14} />
                        Chức vụ
                      </div>
                      <div
                        style={{
                          color: "#111827",
                          fontSize: "16px",
                          fontWeight: "600",
                        }}
                      >
                        {employee.position || "Chưa phân công"}
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div
                      className="p-3 rounded"
                      style={{
                        backgroundColor: "#f9fafb",
                        border: "1px solid #e5e7eb",
                      }}
                    >
                      <div
                        className="d-flex align-items-center gap-2 mb-2"
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        <Clock size={14} />
                        Ngày tạo tài khoản
                      </div>
                      <div
                        style={{
                          color: "#111827",
                          fontSize: "16px",
                          fontWeight: "600",
                        }}
                      >
                        {new Date(employee.createAt).toLocaleDateString("vi-VN")}
                      </div>
                    </div>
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
                {employee.address ? (
                  <div>
                    <div
                      className="p-4 rounded mb-3"
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #10b981",
                      }}
                    >
                      <div className="d-flex align-items-start gap-3">
                        <div
                          className="rounded d-flex align-items-center justify-content-center"
                          style={{
                            width: "40px",
                            height: "40px",
                            minWidth: "40px",
                            backgroundColor: "#10b981",
                          }}
                        >
                          <MapPin size={20} style={{ color: "white" }} />
                        </div>
                        <div className="flex-grow-1">
                          <div
                            style={{
                              color: "#111827",
                              fontSize: "15px",
                              fontWeight: "600",
                              lineHeight: "1.6",
                            }}
                          >
                            {employee.address.street}
                            <br />
                            {employee.address.ward}, {employee.address.district}
                            <br />
                            {employee.address.city}
                          </div>
                          {employee.address.note && (
                            <div
                              className="mt-2 pt-2 border-top"
                              style={{
                                color: "#6b7280",
                                fontSize: "13px",
                                fontStyle: "italic",
                              }}
                            >
                              📝 {employee.address.note}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="row g-3">
                      <div className="col-md-6">
                        <div
                          className="p-3 rounded"
                          style={{
                            backgroundColor: "#f9fafb",
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <div
                            style={{
                              color: "#6b7280",
                              fontSize: "12px",
                              fontWeight: "600",
                              textTransform: "uppercase",
                              marginBottom: "4px",
                            }}
                          >
                            Quận/Huyện
                          </div>
                          <div
                            style={{
                              color: "#111827",
                              fontSize: "14px",
                              fontWeight: "600",
                            }}
                          >
                            {employee.address.district}
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div
                          className="p-3 rounded"
                          style={{
                            backgroundColor: "#f9fafb",
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <div
                            style={{
                              color: "#6b7280",
                              fontSize: "12px",
                              fontWeight: "600",
                              textTransform: "uppercase",
                              marginBottom: "4px",
                            }}
                          >
                            Phường/Xã
                          </div>
                          <div
                            style={{
                              color: "#111827",
                              fontSize: "14px",
                              fontWeight: "600",
                            }}
                          >
                            {employee.address.ward}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="text-center p-5"
                    style={{
                      backgroundColor: "#f9fafb",
                      borderRadius: "8px",
                    }}
                  >
                    <MapPin
                      size={48}
                      style={{ color: "#d1d5db", marginBottom: "12px" }}
                    />
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      Chưa có thông tin địa chỉ
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Info Card */}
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
                  Thông tin bổ sung
                </h5>
              </div>
              <div className="card-body p-4">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div
                      className="p-3 rounded text-center"
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #d1fae5",
                      }}
                    >
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        Tham gia
                      </div>
                      <div
                        style={{
                          color: "#10b981",
                          fontSize: "16px",
                          fontWeight: "700",
                        }}
                      >
                        {new Date(employee.createAt).toLocaleDateString("vi-VN")}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div
                      className="p-3 rounded text-center"
                      style={{
                        backgroundColor: "#f0f9ff",
                        border: "1px solid #dbeafe",
                      }}
                    >
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        Số vai trò
                      </div>
                      <div
                        style={{
                          color: "#1e40af",
                          fontSize: "16px",
                          fontWeight: "700",
                        }}
                      >
                        {employee.roleNames.length}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div
                      className="p-3 rounded text-center"
                      style={{
                        backgroundColor: "#fef3c7",
                        border: "1px solid #fde68a",
                      }}
                    >
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "12px",
                          fontWeight: "600",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        Trạng thái
                      </div>
                      <div
                        style={{
                          color: "#92400e",
                          fontSize: "16px",
                          fontWeight: "700",
                        }}
                      >
                        Hoạt động
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default EmployeeDetail;