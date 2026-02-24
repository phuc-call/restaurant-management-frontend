import { useEffect, useState } from "react";
import { Modal, Spinner } from "react-bootstrap";
import { fetchFloorTables } from "../../service/tableService";

export default function FloorTableMap({ show, onClose }) {
  const [floors, setFloors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!show) return;

    const load = async () => {
      setLoading(true);
      const res = await fetchFloorTables();
      setFloors(res.data || []);
      setLoading(false);
    };

    load();
  }, [show]);

  return (
    <Modal show={show} onHide={onClose} size="lg" centered scrollable>
      <Modal.Header 
        closeButton
        style={{
          borderBottom: "2px solid #f3f4f6",
          padding: "20px 24px"
        }}
      >
        <Modal.Title style={{ fontSize: 18, fontWeight: 600, color: "#1f2937" }}>
          Sơ đồ bàn theo tầng
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ padding: "24px", background: "#fafafa" }}>
        {loading ? (
          <div 
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "60px 20px",
              gap: 16
            }}
          >
            <Spinner animation="border" style={{ color: "#374151" }} />
            <div style={{ color: "#6b7280", fontSize: 14 }}>
              Đang tải...
            </div>
          </div>
        ) : floors.length === 0 ? (
          <div 
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#9ca3af",
              fontSize: 14
            }}
          >
            Không có dữ liệu
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {floors.map((floor) => (
              <div key={floor.floor}>
                {/* FLOOR HEADER */}
                <div 
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 16,
                    paddingBottom: 12,
                    borderBottom: "1px solid #e5e7eb"
                  }}
                >
                  <div 
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: "#374151",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: 700,
                      fontSize: 14
                    }}
                  >
                    {floor.floor.replace("FLOOR_", "")}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, color: "#1f2937" }}>
                      {floor.floor.replace("FLOOR_", "Tầng ")}
                    </div>
                    <div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>
                      {floor.tableName.length} bàn
                    </div>
                  </div>
                </div>

                {/* TABLE GRID */}
                {floor.tableName.length === 0 ? (
                  <div 
                    style={{ 
                      color: "#9ca3af", 
                      fontStyle: "italic",
                      padding: "24px",
                      background: "white",
                      borderRadius: 8,
                      textAlign: "center",
                      fontSize: 14,
                      border: "1px dashed #e5e7eb"
                    }}
                  >
                    {floor.message || "Chưa có bàn"}
                  </div>
                ) : (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
                      gap: 12
                    }}
                  >
                    {floor.tableName.map((name, i) => (
                      <div
                        key={i}
                        style={{
                          height: 80,
                          borderRadius: 8,
                          background: "white",
                          border: "1.5px solid #e5e7eb",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 14,
                          fontWeight: 600,
                          color: "#374151",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#374151";
                          e.currentTarget.style.transform = "translateY(-2px)";
                          e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#e5e7eb";
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.05)";
                        }}
                      >
                        {name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Modal.Body>

      <Modal.Footer 
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "16px 24px",
          background: "white"
        }}
      >
        <button
          onClick={onClose}
          style={{
            padding: "10px 24px",
            borderRadius: 6,
            border: "1px solid #d1d5db",
            background: "white",
            color: "#374151",
            fontWeight: 500,
            fontSize: 14,
            cursor: "pointer",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#f9fafb";
            e.currentTarget.style.borderColor = "#9ca3af";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "white";
            e.currentTarget.style.borderColor = "#d1d5db";
          }}
        >
          Đóng
        </button>
      </Modal.Footer>
    </Modal>
  );
}