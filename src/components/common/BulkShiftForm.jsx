import { useState, useEffect } from "react";
import { MapPin, Trash2, Save } from "lucide-react";
import {
  assignBulkShift,
  getEmployeesByScheduleStatus,
} from "../../service/userService";
import EmployeeSelect from "./EmployeeSelect";

const BulkShiftForm = ({ showMessage }) => {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);

  // ✅ FILTER CHO schedule-status
  const [filter] = useState({
    from: "",
    to: "",
    hasSchedule: false, // 👈 nhân viên CHƯA có lịch
    userName: "",
  });

  const [bulkShift, setBulkShift] = useState({
    staffIds: [],
    workDate: "",
    shiftType: "MORNING",
    floors: [],
    note: "",
  });

  const shiftTypes = ["MORNING", "AFTERNOON", "EVENING"];
  const floorOptions = ["FLOOR_1", "FLOOR_2", "FLOOR_3"];

  // ✅ LẤY DANH SÁCH NHÂN VIÊN QUA schedule-status
  useEffect(() => {
    getEmployeesByScheduleStatus({
      ...filter,
      pageSize: 100,
    })
      .then((res) => setEmployees(res.content || []))
      .catch(() => { });
  }, [filter]);

  const addStaffId = (value) => {
    if (!value) return;
    setBulkShift((prev) => ({
      ...prev,
      staffIds: [...new Set([...prev.staffIds, Number(value)])],
    }));
  };

  const removeStaffId = (id) => {
    setBulkShift((prev) => ({
      ...prev,
      staffIds: prev.staffIds.filter((x) => x !== id),
    }));
  };

  const toggleFloor = (floor) => {
    setBulkShift((prev) => ({
      ...prev,
      floors: prev.floors.includes(floor)
        ? prev.floors.filter((f) => f !== floor)
        : [...prev.floors, floor],
    }));
  };

  const handleSubmit = async () => {
    if (!bulkShift.staffIds.length || !bulkShift.workDate) {
      showMessage("error", "Vui lòng thêm nhân viên và chọn ngày làm việc");
      return;
    }

    setLoading(true);
    try {
      await assignBulkShift(bulkShift);
      showMessage("success", "Phân ca hàng loạt thành công");
      setBulkShift({
        staffIds: [],
        workDate: "",
        shiftType: "MORNING",
        floors: [],
        note: "",
      });
    } catch (error) {
      showMessage("error", "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "32px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      {/* ===== DANH SÁCH NHÂN VIÊN ===== */}
      <div style={{ marginBottom: "24px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "500",
            color: "#0f172a",
            fontSize: "14px",
          }}
        >
          Danh sách nhân viên
        </label>

        {/* ✅ XÓA thẻ <select>, thay bằng component EmployeeSelect card */}
        <EmployeeSelect
          employees={employees}
          selectedIds={bulkShift.staffIds}
          onChange={(ids) => setBulkShift((prev) => ({ ...prev, staffIds: ids }))}
        />

        {/* Phần hiển thị nhân viên đã chọn giữ nguyên */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
          {bulkShift.staffIds.map((id) => {
            const emp = employees.find((e) => e.userId === id);
            return (
              <div
                key={id}
                style={{
                  padding: "8px 12px",
                  background: "#d1fae5",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#065f46",
                }}
              >
                {emp ? `${emp.fullName || emp.userName} (ID: ${id})` : `ID: ${id}`}
                <button
                  onClick={() => removeStaffId(id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: "0",
                    display: "flex",
                    color: "#065f46",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== NGÀY + CA LÀM VIỆC ===== */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
              color: "#0f172a",
              fontSize: "14px",
            }}
          >
            Ngày làm việc
          </label>
          <input
            type="date"
            value={bulkShift.workDate}
            onChange={(e) =>
              setBulkShift({ ...bulkShift, workDate: e.target.value })
            }
            style={{
              width: "100%",
              padding: "12px",
              border: "2px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
              color: "#0f172a",
              fontSize: "14px",
            }}
          >
            Ca làm việc
          </label>
          <select
            value={bulkShift.shiftType}
            onChange={(e) =>
              setBulkShift({ ...bulkShift, shiftType: e.target.value })
            }
            style={{
              width: "100%",
              padding: "12px",
              border: "2px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          >
            {shiftTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* ===== KHU VỰC LÀM VIỆC ===== */}
        <div style={{ gridColumn: "1 / -1" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "500",
              color: "#0f172a",
              fontSize: "14px",
            }}
          >
            Khu vực làm việc
          </label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {floorOptions.map((floor) => (
              <button
                key={floor}
                onClick={() => toggleFloor(floor)}
                style={{
                  padding: "8px 16px",
                  border: "2px solid #e2e8f0",
                  borderRadius: "8px",
                  background: bulkShift.floors.includes(floor)
                    ? "#d1fae5"
                    : "white",
                  color: bulkShift.floors.includes(floor)
                    ? "#065f46"
                    : "#64748b",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                <MapPin
                  size={14}
                  style={{ marginRight: "4px", verticalAlign: "middle" }}
                />
                {floor}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== GHI CHÚ ===== */}
      <div style={{ marginTop: "24px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "500",
            color: "#0f172a",
            fontSize: "14px",
          }}
        >
          Ghi chú
        </label>
        <textarea
          value={bulkShift.note}
          onChange={(e) =>
            setBulkShift({ ...bulkShift, note: e.target.value })
          }
          rows={3}
          style={{
            width: "100%",
            padding: "12px",
            border: "2px solid #e2e8f0",
            borderRadius: "8px",
            fontSize: "14px",
            resize: "vertical",
          }}
          placeholder="Thêm ghi chú (không bắt buộc)"
        />
      </div>

      {/* ===== BUTTON SUBMIT ===== */}
      <button
        onClick={handleSubmit}
        disabled={loading || bulkShift.staffIds.length === 0}
        style={{
          marginTop: "24px",
          padding: "14px 32px",
          background:
            loading || bulkShift.staffIds.length === 0
              ? "#94a3b8"
              : "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: "600",
          cursor:
            loading || bulkShift.staffIds.length === 0
              ? "not-allowed"
              : "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Save size={18} />
        {loading ? "Đang xử lý..." : "Phân ca hàng loạt"}
      </button>
    </div>
  );
};

export default BulkShiftForm;