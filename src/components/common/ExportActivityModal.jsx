import React, { useState } from "react";
import { Modal, Button, Form, Row, Col, Spinner } from "react-bootstrap";
import axios from "axios";
import { exportMyActivityLog } from "../../service/activityLogService";

const ExportActivityModal = ({ show, onClose }) => {
  const [exportAll, setExportAll] = useState(true);
  const [entityType, setEntityType] = useState("ORDER");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(false);
const [fileName, setFileName] = useState("");

  const handleExport = async () => {
  if (!exportAll && (!fromDate || !toDate)) {
    alert("Vui lòng chọn đầy đủ thời gian");
    return;
  }

  setLoading(true);
  try {
    const res = await exportMyActivityLog({
      entityType: exportAll ? null : entityType,
      fromDate: exportAll ? null : fromDate,
      toDate: exportAll ? null : toDate,
      nameFile: fileName || null, // GỬI TÊN FILE
    });

    const blob = new Blob([res.data], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;

    // Nếu backend set filename rồi → browser tự dùng
    a.download = fileName
      ? `${fileName}.xlsx`
      : "my-activity-log.xlsx";

    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    onClose();
  } catch (err) {
    console.error(err);
    alert("Xuất file thất bại");
  } finally {
    setLoading(false);
  }
};


  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Xuất báo cáo hoạt động</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* EXPORT ALL */}
          <Form.Check
            type="switch"
            id="export-all"
            label="Xuất tất cả hoạt động"
            checked={exportAll}
            onChange={(e) => setExportAll(e.target.checked)}
            className="mb-3"
          />

          {/* ENTITY TYPE */}
          <Row className="mb-3">
            <Col>
              <Form.Label>Loại hoạt động</Form.Label>
              <Form.Select
                value={entityType}
                disabled={exportAll}
                onChange={(e) => setEntityType(e.target.value)}
              >
                <option value="ORDER">ORDER</option>
                <option value="CART">CART</option>
                <option value="BOOKING">BOOKING</option>
              </Form.Select>
            </Col>
          </Row>

          {/* FROM DATE */}
          <Row className="mb-3">
            <Col>
              <Form.Label>Từ thời gian</Form.Label>
              <Form.Control
                type="datetime-local"
                disabled={exportAll}
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </Col>
          </Row>

          {/* TO DATE */}
          <Row>
            <Col>
              <Form.Label>Đến thời gian</Form.Label>
              <Form.Control
                type="datetime-local"
                disabled={exportAll}
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </Col>
          </Row>
          <Row className="mb-3">
  <Col>
    <Form.Label>Tên file Excel</Form.Label>
    <Form.Control
      type="text"
      placeholder="VD: phucbaocao"
      value={fileName}
      onChange={(e) => setFileName(e.target.value)}
    />
  </Col>
</Row>

        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Hủy
        </Button>
        <Button variant="success" onClick={handleExport} disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Xuất Excel"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ExportActivityModal;
