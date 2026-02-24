// ============================================
// 3. BookingManagerPage.jsx - Sử dụng PageWrapper
// ============================================
import { FaCopy } from "react-icons/fa";
import { useEffect, useState } from "react";
import {
  Table,
  Spinner,
  Form,
  Button,
  Row,
  Col,
  Badge,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import { useNavigate, useOutletContext } from "react-router-dom";
import PageWrapper from "../../components/common/PageWrapper"; // Import component
import BookingDetailOverlay from "./BookingDetailOverlay";
import ToastMessage from "../../service/ToastMessage";
import { CalendarCheck } from "lucide-react";
import { Modal } from "react-bootstrap";
import FloorTableMap from "../../components/common/FloorTableMap";
// API booking
import {
  getAllBookings,
  approveBooking,
  cancelBookingByAdmin,
  getBookingStatuses,
  getBookingsByStatus,
  getBookingsByTable,
  checkIn,
  cancelBooking,
  completeBooking,
} from "../../service/BookingService";

// WebSocket booking
import {
  connectBookingSocket,
  disconnectBookingSocket,
} from "../../service/bookingWebSocket";

const isToday = (dateString) => {
  if (!dateString) return false;
  const d = new Date(dateString);
  const today = new Date();
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
};

const BookingManagerPage = () => {
  const { role } = useOutletContext();
  const isAdmin = role === "ADMIN";
  const isManager = role === "MANAGER";
  const isStaff = role === "STAFF";

  const navigate = useNavigate();
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [copiedPhoneId, setCopiedPhoneId] = useState(null);
  const [showFloorMap, setShowFloorMap] = useState(false);

  const [statuses, setStatuses] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedTable, setSelectedTable] = useState("");
  const [filters, setFilters] = useState({
    customerPhone: "",
    minGuests: "",
    maxGuests: "",
    fromDate: "",
    toDate: "",
    customerName: "",
  });
  // ===== Cancel booking modal state =====
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelBookingId, setCancelBookingId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");

  const CANCEL_REASONS = [
    { value: "CUSTOMER_NO_SHOW", label: "Khách không đến" },
    { value: "CUSTOMER_REQUEST", label: "Khách yêu cầu hủy" },
    { value: "CUSTOMER_LATE", label: "Khách đến trễ" },
    { value: "OVERBOOKED", label: "Quá tải bàn" },
    { value: "RESTAURANT_ISSUE", label: "Sự cố nhà hàng" },
  ];

  // ... (giữ nguyên tất cả logic cũ)
  useEffect(() => {
    connectBookingSocket((message) => {
      const { event, data: socketBooking } = message || {};

      if (!socketBooking?.bookingId) return;

      setData((prev) => {
        // ===== BOOKING CREATED =====
        if (event === "BOOKING_CREATED") {
          const exists = prev.some(
            (b) => b.bookingId === socketBooking.bookingId,
          );
          if (exists) return prev;
          return [socketBooking, ...prev];
        }

        // ===== UPDATE STATUS EVENTS =====
        if (
          [
            "BOOKING_CONFIRMED",
            "BOOKING_CANCELLED",
            "BOOKING_CHECKED_IN",
            "BOOKING_COMPLETED",
            "BOOKING_NO_SHOW_AUTO",
            "BOOKING_TABLE_CHANGED",
          ].includes(event)
        ) {
          return prev.map((b) =>
            b.bookingId === socketBooking.bookingId
              ? { ...b, ...socketBooking }
              : b,
          );
        }

        return prev;
      });
    });

    return () => {
      disconnectBookingSocket();
    };
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      if (selectedTable) {
        const res = await getBookingsByTable(selectedTable);
        setData(res || []);
        setTotalPages(1);
        return;
      }

      if (selectedStatus) {
        const res = await getBookingsByStatus(selectedStatus);
        setData(res || []);
        setTotalPages(1);
        return;
      }

      const res = await getAllBookings({
        page,
        size: 10,
        minGuests: filters.minGuests || null,
        maxGuests: filters.maxGuests || null,
        fromDate: filters.fromDate || null,
        toDate: filters.toDate || null,
        customerPhone: filters.customerPhone || null,
        customerName: filters.customerName || null,
      });

      setData(res.content || []);
      setTotalPages(res.totalPages || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [page, selectedStatus]);

  useEffect(() => {
    if (isAdmin || isManager) {
      getBookingStatuses().then(setStatuses);
    }
  }, [isAdmin, isManager]);

  const handleApprove = async (id) => {
    if (!window.confirm("Duyệt booking này?")) return;
    await approveBooking(id);
  };
  const handleComplete = async (id) => {
    if (!window.confirm("Hoàn thành booking này?")) return;

    try {
      await completeBooking(id);
      setToast({
        show: true,
        message: "Hoàn thành booking thành công",
        variant: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: err?.response?.data?.message || "Hoàn thành booking thất bại",
        variant: "danger",
      });

      if (err?.response?.status === 401) {
        setTimeout(() => navigate("/login"), 1500);
      }
    }
  };

  const handleConfirmCancel = async () => {
    try {
      await cancelBooking(cancelBookingId, cancelReason);

      setToast({
        show: true,
        message: "Hủy booking thành công",
        variant: "success",
      });

      setShowCancelModal(false);
    } catch (err) {
      setToast({
        show: true,
        message: err?.response?.data?.message || "Hủy booking thất bại",
        variant: "danger",
      });
    }
  };

  const handleCheckIn = async (id) => {
    if (!window.confirm("Check-in khách cho booking này?")) return;
    try {
      await checkIn(id);
      setToast({
        show: true,
        message: "Check-in thành công",
        variant: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: err?.response?.data?.message || "Check-in thất bại",
        variant: "danger",
      });
      if (err?.response?.status === 401) {
        setTimeout(() => navigate("/login"), 1500);
      }
    }
  };

  const handleFilter = () => {
    setPage(0);
    fetchBookings();
  };

  const resetFilter = () => {
    setFilters({
      customerPhone: "",
      minGuests: "",
      maxGuests: "",
      fromDate: "",
      toDate: "",
      customerName: "",
    });
    setSelectedStatus("");
    setPage(0);
    fetchBookings();
  };

  return (
    <PageWrapper
      icon={CalendarCheck}
      title="Quản lý đặt bàn"
      subtitle="Danh sách và trạng thái đặt bàn hiện tại"
      toolbar={
        <>
          {/* FILTER SECTION */}
          <Row className="g-3 mb-3 align-items-end">
            <Col md={2}>
              <Form.Label>SĐT</Form.Label>
              <Form.Control
                placeholder="Số điện thoại"
                value={filters.customerPhone}
                onChange={(e) =>
                  setFilters({ ...filters, customerPhone: e.target.value })
                }
              />
            </Col>
            <Col md={2}>
              <Form.Label>Tên khách</Form.Label>
              <Form.Control
                placeholder="Tên khách hàng"
                value={filters.customerName}
                onChange={(e) =>
                  setFilters({ ...filters, customerName: e.target.value })
                }
              />
            </Col>
            <Col md={1}>
              <Form.Label>Min</Form.Label>
              <Form.Control
                type="number"
                placeholder="Khách"
                value={filters.minGuests}
                onChange={(e) =>
                  setFilters({ ...filters, minGuests: e.target.value })
                }
              />
            </Col>
            <Col md={1}>
              <Form.Label>Max</Form.Label>
              <Form.Control
                type="number"
                placeholder="Khách"
                value={filters.maxGuests}
                onChange={(e) =>
                  setFilters({ ...filters, maxGuests: e.target.value })
                }
              />
            </Col>
            <Col md={2}>
              <Form.Label>Từ ngày</Form.Label>
              <Form.Control
                type="date"
                value={filters.fromDate}
                onChange={(e) =>
                  setFilters({ ...filters, fromDate: e.target.value })
                }
              />
            </Col>
            <Col md={2}>
              <Form.Label>Đến ngày</Form.Label>
              <Form.Control
                type="date"
                value={filters.toDate}
                onChange={(e) =>
                  setFilters({ ...filters, toDate: e.target.value })
                }
              />
            </Col>
            <Col md={2}>
              <Form.Label>Trạng thái</Form.Label>
              <Form.Select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">All</option>
                {statuses.map((s) => (
                  <option key={s.status} value={s.status}>
                    {s.status}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>

          {/* FILTER BUTTONS */}
          <Row>
            <Col className="d-flex gap-2">
              <Button variant="primary" onClick={handleFilter}>
                Lọc
              </Button>

              <Button variant="outline-secondary" onClick={resetFilter}>
                Reset
              </Button>

              {(isStaff || isManager || isAdmin) && (
                <Button variant="success" onClick={() => setShowFloorMap(true)}>
                  Sơ đồ bàn
                </Button>
              )}
            </Col>
          </Row>
        </>
      }
      footer={
        !selectedStatus && (
          <div className="d-flex justify-content-center gap-3">
            <Button
              variant="outline-primary"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Trước
            </Button>
            <span className="align-self-center">
              Trang {page + 1} / {totalPages}
            </span>
            <Button
              variant="outline-primary"
              disabled={page + 1 >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Sau
            </Button>
          </div>
        )
      }
    >
      {/* TABLE CONTENT */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <div className="table-responsive">
          <Table hover style={{ fontSize: 14 }}>
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Bàn</th>
                <th>Số ghế</th>
                <th>Khách</th>
                <th>SĐT</th>
                <th>Thời gian</th>
                <th>Số người</th>
                <th>Trạng thái</th>
                <th>Ghi chú</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 && (
                <tr>
                  <td colSpan={10} className="text-center text-muted py-4">
                    Không có dữ liệu
                  </td>
                </tr>
              )}
              {data.map((b) => {
                const todayHighlight = isToday(b.bookingTime);
                return (
                  <tr
                    key={b.bookingId}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelectedBookingId(b.bookingId)}
                  >
                    <td>{b.bookingId}</td>
                    <td>{b.tableName}</td>
                    <td>{b.seatCount}</td>
                    <td>{b.customerName}</td>
                    <td onClick={(e) => e.stopPropagation()}>
                      {b.customerPhone}

                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          width: 18,
                          height: 18,
                          marginLeft: 6,
                          cursor: "pointer",
                          color:
                            copiedPhoneId === b.bookingId ? "green" : "#0d6efd",
                          fontSize: 12,
                          userSelect: "none",
                        }}
                        title={
                          copiedPhoneId === b.bookingId
                            ? "Đã sao chép"
                            : "Copy số điện thoại"
                        }
                        onClick={() => {
                          navigator.clipboard.writeText(b.customerPhone);
                          setCopiedPhoneId(b.bookingId);

                          setTimeout(() => {
                            setCopiedPhoneId(null);
                          }, 1200);
                        }}
                      >
                        {copiedPhoneId === b.bookingId ? (
                          "✔"
                        ) : (
                          <FaCopy size={14} />
                        )}
                      </span>
                    </td>

                    <td>
                      {new Date(b.bookingTime).toLocaleString("vi-VN")}
                      {todayHighlight && (
                        <Badge bg="danger" className="ms-2">
                          Hôm nay
                        </Badge>
                      )}
                    </td>
                    <td>{b.numberOfGuests}</td>
                    <td>
                      <Badge
                        bg={
                          b.status === "CANCELLED"
                            ? "secondary"
                            : b.status === "CONFIRMED"
                              ? "success"
                              : "warning"
                        }
                      >
                        {b.status}
                      </Badge>
                    </td>
                    <td
                      style={{
                        maxWidth: 150,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        color: "#6c757d",
                        fontStyle: "italic",
                      }}
                      title={b.note}
                    >
                      {b.note || "-"}
                    </td>
                    <td>
                      {(() => {
                        const canApprove = b.status === "PENDING";
                        const canCancel =
                          b.status === "PENDING" || b.status === "CONFIRMED";
                        const canCheckIn = b.status === "CONFIRMED";
                        const canComplete = b.status === "CHECKED_IN";

                        return (
                          <>
                            {/* ===== PENDING → Duyệt ===== */}
                            {canApprove && (
                              <Button
                                size="sm"
                                variant="success"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleApprove(b.bookingId);
                                }}
                              >
                                Duyệt
                              </Button>
                            )}

                            {/* ===== PENDING | CONFIRMED → Hủy ===== */}
                            {canCancel && (
                              <Button
                                size="sm"
                                variant="outline-danger"
                                className="ms-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCancelBookingId(b.bookingId);
                                  setCancelReason("");
                                  setShowCancelModal(true);
                                }}
                              >
                                Hủy
                              </Button>
                            )}

                            {/* ===== CONFIRMED → Check-in ===== */}
                            {canCheckIn && (
                              <Button
                                size="sm"
                                variant="primary"
                                className="ms-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCheckIn(b.bookingId);
                                }}
                              >
                                Check-in
                              </Button>
                            )}

                            {/* ===== CHECKED_IN → Hoàn thành ===== */}
                            {canComplete && (
                              <Button
                                size="sm"
                                variant="warning"
                                className="ms-2"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleComplete(b.bookingId);
                                }}
                              >
                                Hoàn thành
                              </Button>
                            )}
                          </>
                        );
                      })()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      )}

      <BookingDetailOverlay
        bookingId={selectedBookingId}
        onClose={() => setSelectedBookingId(null)}
      />
      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast({ ...toast, show: false })}
      />
      <Modal
        show={showCancelModal}
        onHide={() => setShowCancelModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Hủy booking</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group>
            <Form.Label>Lý do hủy</Form.Label>
            <Form.Select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            >
              <option value="">-- Chọn lý do --</option>
              {CANCEL_REASONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCancelModal(false)}>
            Đóng
          </Button>

          <Button
            variant="danger"
            disabled={!cancelReason}
            onClick={handleConfirmCancel}
          >
            Xác nhận hủy
          </Button>
        </Modal.Footer>
      </Modal>
      <FloorTableMap
        show={showFloorMap}
        onClose={() => setShowFloorMap(false)}
      />
    </PageWrapper>
  );
};

export default BookingManagerPage;
