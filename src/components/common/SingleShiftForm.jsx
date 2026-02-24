import { useState } from "react";
import { MapPin, Save } from "lucide-react";
import { assignShift } from "../../service/userService";

const SingleShiftForm = ({ showMessage }) => {
  const [loading, setLoading] = useState(false);
  const [singleShift, setSingleShift] = useState({
    staffId: "",
    workDate: "",
    shiftType: "MORNING",
    floors: [],
    note: "",
  });

  const shiftTypes = ["MORNING", "AFTERNOON", "EVENING"];
  const floorOptions = ["FLOOR_1", "FLOOR_2", "FLOOR_3"];

  const toggleFloor = (floor) => {
    setSingleShift((prev) => ({
      ...prev,
      floors: prev.floors.includes(floor)
        ? prev.floors.filter((f) => f !== floor)
        : [...prev.floors, floor],
    }));
  };

  const handleSubmit = async () => {
    if (!singleShift.staffId || !singleShift.workDate) {
      showMessage("error", "Vui lòng điền đầy đủ thông tin");
      return;
    }

    setLoading(true);
    try {
      await assignShift({
        staffId: Number(singleShift.staffId),
        workDate: singleShift.workDate,
        shiftType: singleShift.shiftType,
        floors: singleShift.floors,
        note: singleShift.note,
      });

      showMessage("success", "Phân ca thành công");
      setSingleShift({
        staffId: "",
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
            ID Nhân viên
          </label>
          <input
            type="number"
            value={singleShift.staffId}
            onChange={(e) =>
              setSingleShift({ ...singleShift, staffId: e.target.value })
            }
            style={{
              width: "100%",
              padding: "12px",
              border: "2px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "14px",
            }}
            placeholder="Nhập ID nhân viên"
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
            Ngày làm việc
          </label>
          <input
            type="date"
            value={singleShift.workDate}
            onChange={(e) =>
              setSingleShift({ ...singleShift, workDate: e.target.value })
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
            value={singleShift.shiftType}
            onChange={(e) =>
              setSingleShift({ ...singleShift, shiftType: e.target.value })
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
                  background: singleShift.floors.includes(floor)
                    ? "#d1fae5"
                    : "white",
                  color: singleShift.floors.includes(floor)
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
          value={singleShift.note}
          onChange={(e) => setSingleShift({ ...singleShift, note: e.target.value })}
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
        disabled={loading}
        style={{
          marginTop: "24px",
          padding: "14px 32px",
          background: loading
            ? "#94a3b8"
            : "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: "600",
          cursor: loading ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Save size={18} />
        {loading ? "Đang xử lý..." : "Phân ca"}
      </button>
    </div>
  );
};

export default SingleShiftForm;