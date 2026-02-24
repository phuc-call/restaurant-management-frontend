import { Modal } from "react-bootstrap";
import { useEffect, useState, useMemo } from "react";
import { Card, Spinner, Button, Badge, Row, Col } from "react-bootstrap";
import { User, Phone, Users, Calendar, Clock, Hash, FileText } from "lucide-react";
import { getBookingsByDetailTable } from "../../service/BookingService";
import "../../assets/css/BookingDetailPage.css";
import { getStaffTables, changeTableForBooking } from "../../service/tableService";
import {
  connectBookingSocket,
  disconnectBookingSocket
} from "../../service/bookingWebSocket";

const BookingDetailContent = ({ bookingId, onClose }) => {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());
  const [showChangeTable, setShowChangeTable] = useState(false);
  const [tables, setTables] = useState([]);
  const [loadingTables, setLoadingTables] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState(null);

  useEffect(() => {
    connectBookingSocket((message) => {
      const { event, data } = message || {};

      if (
        event === "BOOKING_TABLE_CHANGED" &&
        data?.bookingId === bookingId
      ) {
        setBooking(prev => ({
          ...prev,
          tableName: data.tableName,
          tableStatus: data.tableStatus
        }));
      }
    });

    return () => disconnectBookingSocket();
  }, [bookingId]);



  useEffect(() => {
    if (!bookingId) return;

    const fetchDetail = async () => {
      try {
        const res = await getBookingsByDetailTable(bookingId);
        setBooking(res);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, [bookingId]);

  const loadTables = async () => {
    try {
      setLoadingTables(true);
      const res = await getStaffTables({
        pageNumber: 0,
        pageSize: 20,
        sortBy: "tableId",
        order: "asc",
      });

      setTables(res.data.contents || []);
    } catch (err) {
      console.error("Load tables failed", err);
      alert(err?.response?.data?.message || "Không tải được danh sách bàn");
    } finally {
      setLoadingTables(false);
    }
  };



  const isUrgent = useMemo(() => {
    if (!booking) return false;
    const diff =
      Math.abs(new Date(booking.bookingTime).getTime() - now.getTime()) /
      (1000 * 60);
    return diff <= 30;
  }, [booking, now]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Đang tải thông tin...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="text-center py-5">
        <div className="text-muted">Không tìm thấy thông tin booking</div>
      </div>
    );
  }
  const TABLE_STATUS_COLOR = {
    AVAILABLE: "#198754", // xanh lá
    ORDERING: "#0d6efd",  // xanh dương
    OCCUPIED: "#dc3545",  // đỏ
    RESERVED: "#ffc107",  // vàng
    CLEANING: "#0dcaf0",  // xanh nhạt
    DISABLED: "#6c757d",  // xám
    CLOSED: "#212529"     // đen
  };


  return (
    <Card
      className="shadow border-0"
      style={{
        borderRadius: "8px",
        overflow: "hidden"
      }}
    >
      {/* Header */}
      <Card.Header
        className="border-bottom py-3 px-4"
        style={{
          backgroundColor: isUrgent ? "#dc3545" : "#f1f5f9",
          color: isUrgent ? "white" : "#1e293b",
          borderBottom: isUrgent ? "none" : "2px solid #e2e8f0"
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5 className="mb-1 fw-semibold d-flex align-items-center gap-2">
              <FileText size={20} />
              Booking #{booking.bookingId} 

            </h5>
            <small style={{ opacity: 0.85 }} className="d-flex align-items-center gap-1">
              <Calendar size={14} />
              {new Date(booking.bookingTime).toLocaleDateString("vi-VN", {
                weekday: "long",
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
              })}
            </small>
          </div>
          <Badge
            bg={isUrgent ? "warning" : "success"}
            className="px-3 py-2"
            style={{ fontSize: "0.875rem", fontWeight: "600" }}
          >
            {isUrgent ? "Hôm nay" : booking.status}
          </Badge>
        </div>
      </Card.Header>

      <Card.Body className="p-4" style={{ backgroundColor: "#fafbfc" }}>
        {/* Alert */}
        {isUrgent && (
          <div
            className="alert border mb-4"
            style={{
              backgroundColor: "#fff8e1",
              borderLeft: "4px solid #ff9800",
              borderColor: "#ffe082"
            }}
          >
            <div className="d-flex align-items-center">
              <Clock size={28} className="me-3" style={{ color: "#f57c00" }} />
              <div>
                <strong className="d-block mb-1" style={{ color: "#f57c00" }}>
                  Khẩn cấp!
                </strong>
                <span style={{ color: "#5d4037" }}>
                  Khách hàng sắp đến hoặc đang diễn ra
                </span>
              </div>
            </div>
          </div>
        )}

        <Row className="g-3 mb-4">
          {/* Thông tin khách hàng */}
          <Col md={6}>
            <div
              className="h-100 p-3 border"
              style={{
                backgroundColor: "white",
                borderRadius: "8px",
                borderColor: "#e2e8f0",
                borderLeft: "3px solid #3b82f6"
              }}
            >
              <div className="d-flex align-items-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center me-2"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#dbeafe",
                    borderRadius: "6px"
                  }}
                >
                  <User size={18} style={{ color: "#3b82f6" }} />
                </div>
                <h6 className="mb-0 fw-semibold" style={{ color: "#334155" }}>
                  Thông tin khách hàng
                </h6>
              </div>

              <div className="mb-2">
                <div className="d-flex align-items-center">
                  <User size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Tên khách hàng:</span>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    {booking.customerName}
                  </span>
                </div>
              </div>

              <div className="mb-2">
                <div className="d-flex align-items-center">
                  <Phone size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Số điện thoại:</span>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    {booking.customerPhone}
                  </span>
                </div>
              </div>

              <div>
                <div className="d-flex align-items-center">
                  <Users size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Số lượng khách:</span>
                  <Badge
                    bg="primary"
                    className="px-2 py-1"
                    style={{ fontWeight: "600" }}
                  >
                    {booking.numberOfGuests} người
                  </Badge>
                </div>
              </div>
            </div>
          </Col>

          {/* Thông tin bàn */}
          <Col md={6}>
            <div
              className="h-100 p-3 border"
              style={{
                backgroundColor: "white",
                borderRadius: "8px",
                borderColor: "#e2e8f0",
                borderLeft: "3px solid #10b981"
              }}
            >
              <div className="d-flex align-items-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center me-2"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#d1fae5",
                    borderRadius: "6px"
                  }}
                >
                  <Hash size={18} style={{ color: "#10b981" }} />
                </div>
                <h6 className="mb-0 fw-semibold" style={{ color: "#334155" }}>
                  Chi tiết đặt bàn
                </h6>
              </div>

              <div className="mb-2">
                <div className="d-flex align-items-center">
                  <Hash size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Bàn số:</span> 
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    {booking.tableName}
                  </span>
                  /{" "}
              <span
                style={{
                  color: TABLE_STATUS_COLOR[booking.tableStatus] || "#6c757d",
                  fontWeight: 600
                }}
              >
                {booking.tableStatus}
              </span>
                </div>
              </div>

              <div className="mb-2">
                <div className="d-flex align-items-center">
                  <Clock size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Thời gian:</span>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    {new Date(booking.bookingTime).toLocaleTimeString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </span>
                </div>
              </div>

              <div>
                <div className="d-flex align-items-center">
                  <Calendar size={16} className="me-2" style={{ color: "#64748b", flexShrink: 0 }} />
                  <span className="text-muted me-2">Ngày đặt:</span>
                  <span className="fw-semibold" style={{ color: "#1e293b" }}>
                    {new Date(booking.bookingTime).toLocaleDateString("vi-VN")}
                  </span>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        <Modal show={showChangeTable} onHide={() => setShowChangeTable(false)} centered size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Chọn bàn mới</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {loadingTables ? (
              <Spinner />
            ) : (
              <Row className="g-3">
                {tables.map((t) => (
                  <Col md={4} key={t.tableId}>
                    <Card
                      className={`h-100 ${t.status !== "AVAILABLE" ? "opacity-50" : "cursor-pointer"
                        }`}
                      onClick={() =>
                        t.status === "AVAILABLE" && setSelectedTableId(t.tableId)
                      }
                      border={selectedTableId === t.tableId ? "primary" : ""}
                    >
                      <Card.Body>
                        <h6>{t.tableName}</h6>
                        <div>Số ghế: {t.seatCount}</div>
                        <div>Số Tầng: {t.floops?t.floops:"Null"}</div>
                        <Badge
                          bg={
                            t.status === "AVAILABLE"
                              ? "success"
                              : t.status === "OCCUPIED"
                                ? "danger"
                                : "secondary"
                          }
                        >
                          {t.status}
                        </Badge>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowChangeTable(false)}>
              Hủy
            </Button>

            <Button
              variant="primary"
              disabled={!selectedTableId}
              onClick={async () => {
                try {
                  await changeTableForBooking(booking.bookingId, selectedTableId);
                  setShowChangeTable(false);

                } catch (err) {
                  alert(err?.response?.data?.message || "Đổi bàn thất bại");
                }
              }}
            >
              Xác nhận đổi bàn
            </Button>
          </Modal.Footer>
        </Modal>


        {/* Ghi chú */}
        <div
          className="p-3 border"
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            borderColor: "#e2e8f0",
            borderLeft: "3px solid #f59e0b"
          }}
        >
          <div className="d-flex align-items-center mb-2">
            <div
              className="d-flex align-items-center justify-content-center me-2"
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: "#fef3c7",
                borderRadius: "6px"
              }}
            >
              <FileText size={18} style={{ color: "#f59e0b" }} />
            </div>
            <h6 className="mb-0 fw-semibold" style={{ color: "#334155" }}>
              Ghi chú
            </h6>
          </div>
          <div
            className="fst-italic"
            style={{
              paddingLeft: "40px",
              color: "#64748b",
              lineHeight: "1.6"
            }}
          >
            {booking.note || "Không có ghi chú"}
          </div>
        </div>
      </Card.Body>

      {/* Footer */}
      <Card.Footer
        className="border-top px-4 py-3"
        style={{ backgroundColor: "#f8fafc" }}
      >
        <div className="d-flex justify-content-end align-items-center gap-2">
          <Button
            variant="outline-secondary"
            onClick={onClose}
            className="px-4 fw-semibold"
            style={{ borderRadius: "6px" }}
          >
            Đóng
          </Button>

          <Button
            size="sm"
            variant="primary"
            className="px-4 fw-semibold"
            style={{ borderRadius: "6px" }}
            onClick={() => {
              setShowChangeTable(true);
              loadTables();
            }}
          >
            Đổi bàn
          </Button>
        </div>


      </Card.Footer>
    </Card>
  );
};

export default BookingDetailContent;