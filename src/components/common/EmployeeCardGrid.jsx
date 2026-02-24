import { Check } from "lucide-react";

const EmployeeCardGrid = ({ employees, selectedIds, onToggle }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px",
      }}
    >
      {employees.map((emp) => {
        const selected = selectedIds.includes(emp.userId);

        return (
          <div
            key={emp.userId}
            onClick={() => onToggle(emp.userId)}
            style={{
              position: "relative",
              padding: "16px",
              borderRadius: "12px",
              border: selected
                ? "2px solid #10b981"
                : "2px solid #e5e7eb",
              background: selected ? "#ecfdf5" : "white",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {/* CHECKBOX */}
            <div
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "22px",
                height: "22px",
                borderRadius: "6px",
                border: selected
                  ? "2px solid #10b981"
                  : "2px solid #cbd5f5",
                background: selected ? "#10b981" : "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
              }}
            >
              {selected && <Check size={14} />}
            </div>

            {/* CONTENT */}
            <div style={{ marginBottom: "8px" }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "15px",
                  color: "#0f172a",
                }}
              >
                {emp.fullName || emp.userName}
              </div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>
                {emp.email}
              </div>
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "#475569",
                background: "#f1f5f9",
                display: "inline-block",
                padding: "4px 8px",
                borderRadius: "6px",
              }}
            >
              ID: {emp.userId}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default EmployeeCardGrid;
