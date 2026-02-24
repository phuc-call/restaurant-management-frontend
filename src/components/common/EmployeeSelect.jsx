import { useState, useRef, useEffect } from "react";
import { Check } from "lucide-react";

const EmployeeSelect = ({ employees, selectedIds = [], onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // đóng dropdown khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((x) => x !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <div ref={ref} style={{ position: "relative", width: "100%" }}>
      {/* SELECT BOX */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          padding: "12px",
          border: "2px solid #e2e8f0",
          borderRadius: "8px",
          cursor: "pointer",
          background: "white",
          fontSize: "14px",
        }}
      >
        {selectedIds.length === 0
          ? "-- Chọn nhân viên --"
          : `Đã chọn ${selectedIds.length} nhân viên`}
      </div>

      {/* DROPDOWN */}
      {open && (
        <div
          style={{
            position: "absolute",
            zIndex: 100,
            top: "110%",
            left: 0,
            width: "100%",
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "16px",
            maxHeight: "360px",
            overflowY: "auto",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "12px",
            }}
          >
            {employees.map((emp) => {
              const checked = selectedIds.includes(emp.userId);

              return (
                <div
                  key={emp.userId}
                  onClick={() => toggleSelect(emp.userId)}
                  style={{
                    position: "relative",
                    padding: "12px",
                    borderRadius: "10px",
                    border: checked
                      ? "2px solid #10b981"
                      : "2px solid #e5e7eb",
                    background: checked ? "#ecfdf5" : "white",
                    cursor: "pointer",
                  }}
                >
                  {/* CHECKBOX */}
                  <div
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      width: "20px",
                      height: "20px",
                      borderRadius: "6px",
                      background: checked ? "#10b981" : "white",
                      border: "2px solid #10b981",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                    }}
                  >
                    {checked && <Check size={14} />}
                  </div>

                  <div style={{ fontWeight: 600, fontSize: "14px" }}>
                    {emp.fullName || emp.userName}
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>
                    {emp.email}
                  </div>

                  <div
                    style={{
                      marginTop: "6px",
                      fontSize: "11px",
                      background: "#f1f5f9",
                      display: "inline-block",
                      padding: "3px 6px",
                      borderRadius: "6px",
                    }}
                  >
                    ID: {emp.userId}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeSelect;
