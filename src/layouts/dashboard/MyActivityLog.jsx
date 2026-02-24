import React, { useEffect, useState } from "react";
import { Table, Badge, Form, Row, Col, Button } from "react-bootstrap";
import {
  ClipboardList, FileDown, ShoppingCart,
  BookOpen,
  FileText,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";
import PageWrapper from "../../components/common/PageWrapper";
import { getMyActivityLogs } from "../../service/activityLogService";
import ExportActivityModal from "../../components/common/ExportActivityModal";
import "../../assets/css/my-activity-log.css"

const MyActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [showExport, setShowExport] = useState(false);

  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [entityType, setEntityType] = useState("");
  const [keyword, setKeyword] = useState("");

  const fetchLogs = async () => {
    const data = await getMyActivityLogs({
      page,
      size,
      entityType: entityType || null,
      keyword: keyword || null,
    });

    setLogs(data.content);
    setTotalPages(data.totalPages);
  };

  const getEntityBadge = (entityType) => {
    switch (entityType) {
      case "CART":
        return (
          <Badge className="entity-badge cart">
            <ShoppingCart size={14} className="me-1" />
            CART
          </Badge>
        );
      case "BOOKING":
        return (
          <Badge className="entity-badge booking">
            <BookOpen size={14} className="me-1" />
            BOOKING
          </Badge>
        );
      case "ORDER":
        return (
          <Badge className="entity-badge order">
            <FileText size={14} className="me-1" />
            ORDER
          </Badge>
        );
      default:
        return <Badge bg="secondary">{entityType}</Badge>;
    }
  };
  const getResultBadge = (result) => {
    if (result === "SUCCESS") {
      return (
        <Badge className="result-badge success">
          <CheckCircle size={14} className="me-1" />
          Thành công
        </Badge>
      );
    }
    return (
      <Badge className="result-badge failed">
        <XCircle size={14} className="me-1" />
        Thất bại
      </Badge>
    );
  };



  useEffect(() => {
    fetchLogs();
  }, [page, entityType, keyword]);

  return (
    <>
      <PageWrapper
        icon={ClipboardList}
        title="Hoạt động cá nhân"
        subtitle="Theo dõi các thao tác nghiệp vụ của bạn trong hệ thống"
        toolbar={
          <Form>
            <Row className="g-3 align-items-center">
              {/* FILTER ENTITY */}
              <Col md={3}>
                <Form.Select
                  value={entityType}
                  onChange={(e) => {
                    setPage(0);
                    setEntityType(e.target.value);
                  }}
                >
                  <option value="">Tất cả loại</option>
                  <option value="CART">Cart</option>
                  <option value="BOOKING">Booking</option>
                  <option value="ORDER">Order</option>
                </Form.Select>
              </Col>

              {/* SEARCH */}
              <Col md={5}>
                <Form.Control
                  placeholder="Tìm theo hành động hoặc ghi chú..."
                  value={keyword}
                  onChange={(e) => {
                    setPage(0);
                    setKeyword(e.target.value);
                  }}
                />
              </Col>

              {/* EXPORT BUTTON */}
              <Col md={4} className="text-end">
                <Button
                  variant="success"
                  onClick={() => setShowExport(true)}
                >
                  <FileDown size={16} className="me-2" />
                  Xuất Excel
                </Button>
              </Col>
            </Row>
          </Form>
        }
        footer={
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted small">
              Trang {page + 1} / {totalPages}
            </span>
            <div className="d-flex gap-2">
              <Button
                variant="outline-primary"
                size="sm"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
              >
                Trước
              </Button>
              <Button
                variant="outline-primary"
                size="sm"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage(page + 1)}
              >
                Sau
              </Button>
            </div>
          </div>
        }
      >
        <Table hover responsive className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Thời gian</th>
              <th>Loại</th>
              <th>Hành động</th>
              <th>Ghi chú</th>
              <th>Kết quả</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">
                  Không có dữ liệu
                </td>
              </tr>
            )}

            {logs.map((log) => (
              <tr key={log.id}>
                <td className="text-muted small">
                  <Clock size={14} className="me-1 text-primary" />
                  {new Date(log.performedAt).toLocaleString("vi-VN")}
                </td>

                <td>{getEntityBadge(log.entityType)}</td>
             <td>
  <span className="action-pill">
    {log.action}
  </span>
</td>

                <td className="text-muted">{log.note}</td>
                <td>{getResultBadge(log.result)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </PageWrapper>

      {/* EXPORT MODAL */}
      <ExportActivityModal
        show={showExport}
        onClose={() => setShowExport(false)}
      />
    </>
  );
};

export default MyActivityLog;
