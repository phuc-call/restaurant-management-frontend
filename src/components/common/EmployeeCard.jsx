import { Card } from "react-bootstrap";
import { Mail, Phone, Briefcase, MapPin } from "lucide-react";

import { updateUserStatus } from "../../service/userService";
import { useState, useEffect } from "react";


const DEFAULT_AVATAR = "/images/avatar-default.png";
const API_BASE = "http://localhost:8080";

const EmployeeCard = ({ employee }) => {
  const [status, setStatus] = useState(employee.accountStatus);


  const [loading, setLoading] = useState(false);

  const isLocked = status === "LOCKED";


  const handleToggleStatus = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const newStatus = status === "ACTIVE" ? "LOCKED" : "ACTIVE";

    try {
      setLoading(true);
      await updateUserStatus(employee.userId, newStatus);
      setStatus(newStatus);
    } finally {
      setLoading(false);
    }
  };
useEffect(() => {
  setStatus(employee.accountStatus);
}, [employee.accountStatus]);


  const avatarUrl = employee.imageDTO?.imageUrl
    ? `${API_BASE}${employee.imageDTO.imageUrl}`
    : DEFAULT_AVATAR;

  return (
    <div
      className="card shadow-sm h-100"
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        backgroundColor: "white",
        transition: "all 0.3s ease",
        cursor: isLocked ? "not-allowed" : "pointer",
        opacity: isLocked ? 0.55 : 1,
        filter: isLocked ? "grayscale(100%)" : "none",

      }}
      onMouseEnter={(e) => {
        if (isLocked) return;

        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.12)";
        e.currentTarget.style.borderColor = "#10b981";
      }}
      onMouseLeave={(e) => {
        if (isLocked) return;

        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px 0 rgb(0 0 0 / 0.1)";
        e.currentTarget.style.borderColor = "#e5e7eb";
      }}
    >
      <div className="card-body p-4">
        {/* Header: Avatar + Name */}


        <div className="d-flex align-items-start gap-3 mb-4">
          {/* Avatar */}
          <div
            style={{
              width: "72px",
              height: "72px",
              minWidth: "72px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              padding: "3px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "10px",
                overflow: "hidden",
                background: "#fff",
              }}
            >
              <img
                src={avatarUrl}
                alt={employee.userName}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Name + Badge */}
          <div className="flex-grow-1" style={{ minWidth: 0 }}>
            <h5
              className="fw-bold mb-2"
              style={{
                color: "#111827",
                fontSize: "17px",
                lineHeight: "1.3",
              }}
            >
              {employee.userName}
            </h5>

            {/* Position Badge */}
            <div
              className="d-inline-flex align-items-center gap-1 px-3 py-1"
              style={{
                background: employee.position
                  ? "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)"
                  : "#f3f4f6",
                color: employee.position ? "#065f46" : "#6b7280",
                borderRadius: "20px",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              <Briefcase size={13} />
              <span>{employee.position || "Chưa phân công"}</span>
            </div>
          </div>
          <div
            className="form-check form-switch"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              className="form-check-input"
              type="checkbox"
              checked={status === "ACTIVE"}
              disabled={loading}
              onChange={handleToggleStatus}
            />
          </div>
        </div>

        {/* Contact Info */}
        <div
          className="d-flex flex-column gap-3 p-3 rounded"
          style={{
            backgroundColor: "#f9fafb",
            border: "1px solid #e5e7eb",
          }}
        >
          {/* Email */}
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded d-flex align-items-center justify-content-center"
              style={{
                width: "32px",
                height: "32px",
                minWidth: "32px",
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
                  marginBottom: "2px",
                }}
              >
                Email
              </div>
              <div
                className="text-truncate"
                style={{
                  color: "#111827",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                {employee.email}
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded d-flex align-items-center justify-content-center"
              style={{
                width: "32px",
                height: "32px",
                minWidth: "32px",
                backgroundColor: "#d1fae5",
              }}
            >
              <Phone size={16} style={{ color: "#065f46" }} />
            </div>
            <div className="flex-grow-1" style={{ minWidth: 0 }}>
              <div
                style={{
                  color: "#6b7280",
                  fontSize: "11px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  marginBottom: "2px",
                }}
              >
                Số điện thoại
              </div>
              <div
                style={{
                  color: "#111827",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                {employee.phone || "Chưa cập nhật"}
              </div>
            </div>
          </div>

          {/* Address (if available) */}
          {employee.address && (
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded d-flex align-items-center justify-content-center"
                style={{
                  width: "32px",
                  height: "32px",
                  minWidth: "32px",
                  backgroundColor: "#fef3c7",
                }}
              >
                <MapPin size={16} style={{ color: "#92400e" }} />
              </div>
              <div className="flex-grow-1" style={{ minWidth: 0 }}>
                <div
                  style={{
                    color: "#6b7280",
                    fontSize: "11px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    marginBottom: "2px",
                  }}
                >
                  Địa chỉ
                </div>
                <div
                  className="text-truncate"
                  style={{
                    color: "#111827",
                    fontSize: "14px",
                    fontWeight: "500",
                  }}
                >
                  {employee.address}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}

      </div>
    </div>
  );
};

export default EmployeeCard;