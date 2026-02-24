import { useEffect, useState } from "react";
import { Users, UserPlus } from "lucide-react";
import PageWrapper from "../../components/common/PageWrapper";
import EmployeeCard from "../../components/common/EmployeeCard";
import Pagination from "../../components/common/Pagination";
import { getEmployees } from "../../service/userService";
import { Row, Col, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [roleName, setRoleName] = useState("");

  const pageSize = 9; // Chia hết cho 3 để hiển thị đều

  const loadEmployees = async (pageNumber) => {
    try {
      setLoading(true);
      const res = await getEmployees({
        pageNumber,
        pageSize,
        sortBy: "id",
        order: "asc",
        roleName,
      });

      setEmployees(res.content);
      setTotalPages(res.totalPages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(0);
  }, [roleName]);

  useEffect(() => {
    loadEmployees(page);
  }, [page, roleName]);

  return (
    <PageWrapper
      icon={Users}
      title="Danh sách nhân viên"
      subtitle="Quản lý toàn bộ nhân viên trong hệ thống"
      headerActions={
        <Link to="employeeCreate">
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
          >
            <UserPlus size={18} />
            <span>Thêm nhân viên</span>
          </button>
        </Link>
      }
    >
      {/* Filter Section */}
      <div
        className="card shadow-sm mb-4"
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          backgroundColor: "white",
        }}
      >
        <div className="card-body p-3">
          <div className="d-flex align-items-center gap-3">
            <label
              htmlFor="roleFilter"
              style={{
                color: "#374151",
                fontWeight: "600",
                fontSize: "14px",
                minWidth: "fit-content",
              }}
            >
              Lọc theo vai trò:
            </label>
            <select
              id="roleFilter"
              className="form-select"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              style={{
                maxWidth: "250px",
                borderColor: "#e5e7eb",
                borderRadius: "8px",
                padding: "8px 14px",
              }}
            >
              <option value="">Tất cả nhân viên</option>
              <option value="STAFF">STAFF</option>
              <option value="ADMIN">ADMIN</option>
              <option value="MANAGER">MANAGER</option>
            </select>
            <div
              className="badge"
              style={{
                backgroundColor: "#f3f4f6",
                color: "#374151",
                fontSize: "13px",
                padding: "6px 12px",
              }}
            >
              Tổng: <strong>{employees.length}</strong> nhân viên
            </div>
          </div>
        </div>
      </div>

      {/* Employee Cards */}
      <div style={{ position: "relative", minHeight: "400px" }}>
        {loading && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(255,255,255,0.8)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 10,
              borderRadius: "12px",
            }}
          >
            <div className="text-center">
              <Spinner
                animation="border"
                style={{ color: "#10b981", width: "3rem", height: "3rem" }}
              />
              <div
                className="mt-3"
                style={{ color: "#6b7280", fontSize: "14px", fontWeight: "500" }}
              >
                Đang tải dữ liệu...
              </div>
            </div>
          </div>
        )}

        {employees.length === 0 && !loading ? (
          <div
            className="card shadow-sm text-center"
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              backgroundColor: "white",
              padding: "60px 20px",
            }}
          >
            <Users size={48} style={{ color: "#d1d5db", margin: "0 auto 16px" }} />
            <h5 style={{ color: "#6b7280", fontWeight: "600" }}>
              Không tìm thấy nhân viên
            </h5>
            <p style={{ color: "#9ca3af", fontSize: "14px", marginBottom: 0 }}>
              Thử thay đổi bộ lọc hoặc thêm nhân viên mới
            </p>
          </div>
        ) : (
          <Row className="g-4">
            {employees.map((emp) => (
              <Col key={emp.userId} xs={12} md={6} lg={4}>
                <Link
                  to={`employeeDetail/${emp.userId}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "block",
                  }}
                >
                  <EmployeeCard employee={emp} />
                </Link>
              </Col>
            ))}
          </Row>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-4">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default EmployeeList;