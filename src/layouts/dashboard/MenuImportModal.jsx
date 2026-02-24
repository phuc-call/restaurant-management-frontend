import { useEffect, useState } from "react";
import { X, FileUp, CheckCircle, Plus } from "lucide-react";
import { importMenuExcel } from "../../service/menuItemsService";
import {
  connectImportProgress,
  disconnectImportProgress,
} from "../../service/websocketService";

export default function MenuImportModal({ onClose, onSuccess }) {
  const [excelFile, setExcelFile] = useState(null);

  // 🔥 NHIỀU NHÓM ẢNH
  const [imageGroups, setImageGroups] = useState([[]]);

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(null);
  const [errors, setErrors] = useState([]);

  // ================= WEBSOCKET PROGRESS =================
  useEffect(() => {
    connectImportProgress((data) => {
      setProgress(data);

      if (data.done) {
        // đóng sau khi user thấy kết quả
        setTimeout(() => {
          onSuccess();
        }, 1000);
      }
    });

    return () => disconnectImportProgress();
  }, [onSuccess]);

  // ================= IMAGE HANDLER =================
  const handleImageChange = (index, files) => {
    const newGroups = [...imageGroups];
    newGroups[index] = Array.from(files);
    setImageGroups(newGroups);
  };

  const addImageGroup = () => {
    setImageGroups([...imageGroups, []]);
  };

  // ================= IMPORT =================
  const handleImport = async () => {
    if (!excelFile) {
      alert("Vui lòng chọn file Excel");
      return;
    }

    try {
      setLoading(true);
      setProgress(null);
      setErrors([]);

      // 🔥 GỘP TẤT CẢ ẢNH
      const allImages = imageGroups.flat();

      const res = await importMenuExcel(excelFile, allImages);

      // 🔥 LẤY ERROR TỪ BACKEND
      if (res?.data?.errors?.length > 0) {
        setErrors(res.data.errors);
      }
    } catch (err) {
      alert("Import thất bại");
    } finally {
      setLoading(false);
    }
  };

  const percent =
    progress && progress.totalRow > 0
      ? Math.round((progress.currentRow / progress.totalRow) * 100)
      : 0;

  // ================= UI =================
  return (
    <div className="modal fade show d-block" style={{ background: "#0006" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          {/* HEADER */}
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title d-flex align-items-center">
              <FileUp size={18} className="me-2" />
              Import Menu bằng Excel
            </h5>
            <button className="btn-close btn-close-white" onClick={onClose} />
          </div>

          {/* BODY */}
          <div className="modal-body">
            {/* FILE EXCEL */}
            <div className="mb-3">
              <label className="form-label fw-semibold text-success">
                File Excel menu
              </label>
              <input
                type="file"
                className="form-control"
                accept=".xlsx,.xls"
                onChange={(e) => setExcelFile(e.target.files[0])}
              />
            </div>

            {/* IMAGE GROUPS */}
            <div className="mb-3">
              <label className="form-label fw-semibold text-success">
                Ảnh món ăn (theo tên trong Excel)
              </label>

              {imageGroups.map((_, idx) => (
                <input
                  key={idx}
                  type="file"
                  className="form-control mb-2"
                  multiple
                  accept="image/*"
                  onChange={(e) =>
                    handleImageChange(idx, e.target.files)
                  }
                />
              ))}

              <button
                className="btn btn-outline-success btn-sm"
                onClick={addImageGroup}
              >
                <Plus size={14} className="me-1" />
                Thêm ảnh
              </button>
            </div>

            {/* PROGRESS BAR */}
            {progress && (
              <div className="mt-4">
                <div className="d-flex justify-content-between mb-1">
                  <small className="fw-semibold text-success">
                    {progress.message}
                  </small>
                  <small>{percent}%</small>
                </div>

                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <div className="mt-2 text-muted small">
                  Dòng: {progress.currentRow}/{progress.totalRow} | Thành công:{" "}
                  {progress.successCount}
                </div>

                {progress.done && (
                  <div className="text-success mt-2 fw-semibold d-flex align-items-center">
                    <CheckCircle size={18} className="me-1" />
                    Import hoàn tất
                  </div>
                )}
              </div>
            )}

            {/* ERROR LIST */}
            {errors.length > 0 && (
              <div className="alert alert-danger mt-4">
                <strong>❌ Các dòng lỗi:</strong>
                <ul className="mb-0 mt-2">
                  {errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* FOOTER */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              <X size={16} className="me-1" /> Đóng
            </button>
            <button
              className="btn btn-success"
              onClick={handleImport}
              disabled={loading}
            >
              <FileUp size={16} className="me-1" />
              {loading ? "Đang import..." : "Import"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
