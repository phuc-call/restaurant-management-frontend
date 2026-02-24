import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { Download, FileText } from "lucide-react";
import ToastMessage from "../../../../service/ToastMessage";
import { exportKitchenHistoryExcel } from "../../../../service/kitchenService";

const ExportExcelButton = ({ fromDate, toDate }) => {
  const [showModal, setShowModal] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [customFileName, setCustomFileName] = useState("");
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });

  const handleExport = async (fileName) => {
    try {
      setExporting(true);
      setShowModal(false);

      const res = await exportKitchenHistoryExcel(
        `${fromDate}T00:00:00`,
        `${toDate}T23:59:59`,
        fileName
      );

      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      const disposition = res.headers["content-disposition"];
      let finalName = `${fileName}.xlsx`;

      if (disposition) {
        const match = disposition.match(/filename="(.+)"/);
        if (match?.[1]) finalName = match[1];
      }

      link.href = url;
      link.download = finalName;
      link.click();

      window.URL.revokeObjectURL(url);

      setToast({
        show: true,
        message: "Xuất file thành công",
        variant: "success",
      });
      setCustomFileName("");
    } catch (err) {
      setToast({
        show: true,
        message: "Xuất file thất bại",
        variant: "danger",
      });
    } finally {
      setExporting(false);
    }
  };

  const handleQuickExport = () => {
    const defaultFileName = `lich_su_bep_${fromDate}`;
    handleExport(defaultFileName);
  };

  const handleCustomExport = () => {
    if (!customFileName.trim()) {
      setToast({
        show: true,
        message: "Vui lòng nhập tên file",
        variant: "warning",
      });
      return;
    }
    handleExport(customFileName.trim());
  };

  return (
    <>
      <button
        className="btn d-flex align-items-center"
        onClick={() => setShowModal(true)}
        disabled={exporting}
        style={{
          backgroundColor: "#10b981",
          color: "white",
          fontWeight: "600",
          borderRadius: "6px",
          padding: "8px 16px",
          border: "none",
          fontSize: "14px",
        }}
      >
        <Download size={16} className="me-2" />
        {exporting ? "Đang xuất..." : "Xuất báo cáo Excel"}
      </button>

      {/* Modal xuất file */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        backdrop="static"
      >
        <Modal.Header
          closeButton
          style={{
            backgroundColor: "#f9fafb",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <Modal.Title
            style={{
              color: "#111827",
              fontWeight: "700",
              fontSize: "18px",
            }}
          >
            <Download size={20} className="me-2" style={{ color: "#10b981" }} />
            Xuất báo cáo Excel
          </Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ padding: "24px" }}>
          {/* Option 1: Xuất nhanh */}
          <div
            className="p-3 mb-3 rounded"
            style={{
              backgroundColor: "#f0fdf4",
              border: "2px solid #10b981",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onClick={handleQuickExport}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#dcfce7";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#f0fdf4";
            }}
          >
            <div className="d-flex align-items-start">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center me-3"
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#10b981",
                  flexShrink: 0,
                }}
              >
                <Download size={20} style={{ color: "white" }} />
              </div>
              <div>
                <h6
                  className="mb-1"
                  style={{
                    color: "#111827",
                    fontWeight: "700",
                    fontSize: "15px",
                  }}
                >
                  Xuất file mặc định
                </h6>
                <p
                  className="mb-1"
                  style={{
                    color: "#6b7280",
                    fontSize: "13px",
                    lineHeight: "1.4",
                  }}
                >
                  Tải xuống nhanh với tên file tự động
                </p>
                <code
                  style={{
                    fontSize: "12px",
                    color: "#059669",
                    backgroundColor: "white",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  lich_su_bep_{fromDate}.xlsx
                </code>
              </div>
            </div>
          </div>

          {/* Option 2: Tùy chỉnh tên */}
          <div
            className="p-3 rounded"
            style={{
              backgroundColor: "#eff6ff",
              border: "2px solid #3b82f6",
            }}
          >
            <div className="d-flex align-items-start mb-3">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center me-3"
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#3b82f6",
                  flexShrink: 0,
                }}
              >
                <FileText size={20} style={{ color: "white" }} />
              </div>
              <div>
                <h6
                  className="mb-1"
                  style={{
                    color: "#111827",
                    fontWeight: "700",
                    fontSize: "15px",
                  }}
                >
                  Đặt tên file tùy chỉnh
                </h6>
                <p
                  className="mb-0"
                  style={{
                    color: "#6b7280",
                    fontSize: "13px",
                    lineHeight: "1.4",
                  }}
                >
                  Nhập tên file theo ý bạn
                </p>
              </div>
            </div>

            <input
              type="text"
              className="form-control mb-2"
              placeholder="Ví dụ: bao_cao_bep_thang_1"
              value={customFileName}
              onChange={(e) => setCustomFileName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleCustomExport();
                }
              }}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                padding: "8px 12px",
                fontSize: "14px",
              }}
            />

            <button
              className="btn w-100 d-flex align-items-center justify-content-center"
              onClick={handleCustomExport}
              style={{
                backgroundColor: "#3b82f6",
                color: "white",
                fontWeight: "600",
                borderRadius: "6px",
                padding: "8px 16px",
                border: "none",
                fontSize: "14px",
              }}
            >
              <Download size={16} className="me-2" />
              Xuất file
            </button>
          </div>
        </Modal.Body>

        <Modal.Footer
          style={{
            backgroundColor: "#f9fafb",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <Button
            variant="light"
            onClick={() => {
              setShowModal(false);
              setCustomFileName("");
            }}
            style={{
              color: "#6b7280",
              fontWeight: "600",
              border: "1px solid #e5e7eb",
            }}
          >
            Hủy
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </>
  );
};

export default ExportExcelButton;