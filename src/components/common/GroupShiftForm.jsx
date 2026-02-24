import { useState, useEffect } from "react";
import { MapPin, Plus, Trash2, Save } from "lucide-react";
import { createShiftGroup, getEmployeesByScheduleStatus } from "../../service/userService";

import EmployeeSelect from "./EmployeeSelect";
const GroupShiftForm = ({ showMessage }) => {
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [groupShift, setGroupShift] = useState({
    staffIds: [],
    workDate: "",
    shiftType: "MORNING",
    floors: [],
    note: "",
  });

  const shiftTypes = ["MORNING", "AFTERNOON", "EVENING"];
  const floorOptions = ["FLOOR_1", "FLOOR_2", "FLOOR_3"];

  const [filter, setFilter] = useState({
    from: "",
    to: "",
    hasSchedule: false,
    userName: "",
  });


  useEffect(() => {
    getEmployeesByScheduleStatus({
      ...filter,
      pageSize: 20,
    })
      .then((res) => setEmployees(res.content || []))
      .catch(() => { });
  }, [filter]);


  const toggleFloor = (floor) => {
    setGroupShift((prev) => ({
      ...prev,
      floors: prev.floors.includes(floor)
        ? prev.floors.filter((f) => f !== floor)
        : [...prev.floors, floor],
    }));
  };

  const addStaffId = (value) => {
    if (!value) return;
    setGroupShift((prev) => ({
      ...prev,
      staffIds: [...new Set([...prev.staffIds, parseInt(value)])],
    }));
  };

  const removeStaffId = (id) => {
    setGroupShift((prev) => ({
      ...prev,
      staffIds: prev.staffIds.filter((sid) => sid !== id),
    }));
  };
  const handleSubmit = async () => {
    if (groupShift.staffIds.length === 0 || !groupShift.workDate) {
      showMessage("error", "Vui lòng thêm nhân viên và chọn ngày làm việc");
      return;
    }

    setLoading(true);
    try {
      await createShiftGroup({
        staffIds: groupShift.staffIds,
        workDate: groupShift.workDate,
        shiftType: groupShift.shiftType,
        floors: groupShift.floors,
        note: groupShift.note,
      });


      showMessage("success", "Tạo nhóm ca thành công");
      setGroupShift({
        staffIds: [],
        workDate: "",
        shiftType: "MORNING",
        floors: [],
        note: "",
      });
    } catch (error) {
      showMessage("error", error?.response?.data?.message || "Có lỗi xảy ra");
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
        <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
          {/* ✅ KHÔNG CÓ <select> nữa, chỉ component thôi */}
          <EmployeeSelect
            employees={employees}
            selectedIds={groupShift.staffIds}
            onChange={(ids) =>
              setGroupShift((prev) => ({ ...prev, staffIds: ids }))
            }
          />

          <input
            type="number"
            id="groupStaffInput"
            placeholder="Hoặc nhập ID"
            style={{
              width: "150px",
              padding: "12px",
              border: "2px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          />
          <button
            onClick={() => {
              const input = document.getElementById("groupStaffInput");
              addStaffId(input.value);
              input.value = "";
            }}
            style={{
              padding: "12px 24px",
              background: "#f1f5f9",
              border: "2px solid #e2e8f0",
              borderRadius: "8px",
              color: "#0f172a",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Plus size={16} />
            Thêm
          </button>
        </div>

        {/* Phần hiển thị nhân viên đã chọn giữ nguyên */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {groupShift.staffIds.map((id) => {
            const emp = employees.find((e) => e.userId === id);
            return (
              <div
                key={id}
                style={{
                  padding: "8px 12px",
                  background: "#cffafe",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#164e63",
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
                    color: "#164e63",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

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
            value={groupShift.workDate}
            onChange={(e) =>
              setGroupShift({ ...groupShift, workDate: e.target.value })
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
            value={groupShift.shiftType}
            onChange={(e) =>
              setGroupShift({ ...groupShift, shiftType: e.target.value })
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
                  background: groupShift.floors.includes(floor)
                    ? "#cffafe"
                    : "white",
                  color: groupShift.floors.includes(floor)
                    ? "#164e63"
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
          value={groupShift.note}
          onChange={(e) =>
            setGroupShift({ ...groupShift, note: e.target.value })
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

      <button
        onClick={handleSubmit}
        disabled={loading || groupShift.staffIds.length === 0}
        style={{
          marginTop: "24px",
          padding: "14px 32px",
          background:
            loading || groupShift.staffIds.length === 0
              ? "#94a3b8"
              : "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: "600",
          cursor:
            loading || groupShift.staffIds.length === 0 ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Save size={18} />
        {loading ? "Đang xử lý..." : "Tạo nhóm ca"}
      </button>
    </div>
  );
};

export default GroupShiftForm;