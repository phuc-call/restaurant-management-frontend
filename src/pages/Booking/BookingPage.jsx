import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Table,
  Tabs,
  Tab,
  Badge,
  InputGroup,
} from "react-bootstrap";
import { createBooking, getBookingsByPhone, cancelBooking } from "../../service/BookingService";
import ToastMessage from "../../service/ToastMessage";


import {
  connectBookingSocket,
  disconnectBookingSocket,
} from "../../service/bookingWebSocket";

const BookingPage = () => {

 useEffect(() => {
  connectBookingSocket((message) => {
    const { event, data } = message;

    // ✅ BOOKING MỚI → THÊM VÀO LIST TRA CỨU
    if (event === "BOOKING_CREATED") {
      setBookings((prev) => {
        const exists = prev.some(b => b.bookingId === data.bookingId);
        return exists ? prev : [data, ...prev];
      });

      // nếu là booking đang hiển thị
      setResult((prev) =>
        prev?.bookingId === data.bookingId ? data : prev
      );
    }

    // ❌ BỊ HỦY
    if (event === "BOOKING_CANCELLED") {
      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === data.bookingId
            ? { ...b, status: data.status }
            : b
        )
      );

      setResult((prev) =>
        prev?.bookingId === data.bookingId
          ? { ...prev, status: data.status }
          : prev
      );
    }
  });

  return () => disconnectBookingSocket();
}, []);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });

  const [tab, setTab] = useState("create");
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    bookingTime: "",
    numberOfGuests: 1,
    note: "",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lookupPhone, setLookupPhone] = useState("");
  const [bookings, setBookings] = useState([]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      ...form,
      bookingTime: form.bookingTime + ":00" // 👈 BẮT BUỘC
    };

    try {
      const data = await createBooking(payload);
      setResult(data);
    } catch (err) {
      setToast({
        show: true,
        message: err.response?.data?.message || "Hủy booking thất bại",
        variant: "danger",
      });

    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    try {
      await cancelBooking(id);
      // ❌ không setBookings
      // ❌ không setResult
    } catch (err) {
      setToast({
        show: true,
        message: err.response?.data?.message || "Hủy booking thất bại",
        variant: "danger",
      });

    }
  };


  const handleLookup = async () => {
    try {
      const data = await getBookingsByPhone(lookupPhone);
      setBookings(data);
    } catch {
      setBookings([]);
    }
  };

  const renderStatus = (status) => {
    const map = {
      PENDING: { bg: "rgba(255, 193, 7, 0.2)", color: "#856404", label: "Chờ duyệt" },
      CONFIRMED: { bg: "rgba(40, 167, 69, 0.2)", color: "#155724", label: "Đã xác nhận" },
      CANCELLED: { bg: "rgba(108, 117, 125, 0.2)", color: "#383d41", label: "Đã hủy" },
      NO_SHOW: { bg: "rgba(220, 53, 69, 0.2)", color: "#721c24", label: "Vắng mặt" },
      CHECKED_IN: { bg: "rgba(23, 162, 184, 0.2)", color: "#0c5460", label: "Đã đến" },
      COMPLETED: { bg: "rgba(52, 58, 64, 0.2)", color: "#1b1e21", label: "Hoàn tất" },
    };
    const config = map[status] || { bg: "#e2e3e5", color: "#383d41", label: status };
    return (
      <Badge style={{ backgroundColor: config.bg, color: config.color, border: `1px solid ${config.color}33`, padding: "6px 12px", borderRadius: "8px" }}>
        {config.label}
      </Badge>
    );
  };

  return (
    <Container fluid className="py-5 min-vh-100" style={{ background: "#f8f9fa" }}>
      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast({ ...toast, show: false })}
      />
      <style>
        {`
          .custom-card { border-radius: 24px; border: none; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
          .nav-tabs { border: none; background: #f1f3f5; padding: 5px; border-radius: 15px; margin-bottom: 2rem !important; }
          .nav-tabs .nav-link { border: none !important; border-radius: 12px !important; color: #6c757d; font-weight: 600; padding: 12px; transition: 0.3s; }
          .nav-tabs .nav-link.active { background: white !important; color: #1f4037 !important; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }
          .form-label { font-weight: 600; color: #495057; font-size: 0.9rem; margin-bottom: 8px; }
          .form-control { border-radius: 12px; padding: 12px 16px; border: 1px solid #dee2e6; transition: 0.3s; }
          .form-control:focus { border-color: #99f2c8; box-shadow: 0 0 0 4px rgba(153, 242, 200, 0.2); }
          .btn-submit { background: linear-gradient(135deg, #1f4037, #438a71); border: none; padding: 14px; font-weight: 600; letter-spacing: 0.5px; transition: 0.3s; }
          .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 8px 15px rgba(31, 64, 55, 0.2); opacity: 0.9; }
          .table thead th { background: #f8f9fa; border-top: none; text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; color: #adb5bd; padding: 15px; }
          .table tbody td { padding: 20px 15px; vertical-align: middle; color: #495057; border-bottom: 1px solid #f1f3f5; }
        `}
      </style>

      <Row className="justify-content-center">
        <Col xl={8} lg={9}>
          <Card className="custom-card">
            <Row className="g-0">
              {/* Bên trái: Banner trang trí */}
              <Col md={4} className="d-none d-md-block" style={{
                background: "linear-gradient(135deg, #1f4037, #99f2c8)",
                padding: "40px", color: "white"
              }}>
                <div className="h-100 d-flex flex-column justify-content-between">
                  <div>
                    <h2 className="fw-bold mb-3">Luxury <br />Restaurant</h2>
                    <div style={{ width: "40px", height: "4px", background: "#99f2c8", marginBottom: "20px" }}></div>
                    <p className="opacity-75">Tận hưởng không gian ẩm thực tinh tế và đẳng cấp bậc nhất.</p>
                  </div>
                  <div className="mt-auto">
                    <small className="d-block opacity-50 mb-2 text-uppercase">Hotline hỗ trợ</small>
                    <h5 className="fw-bold">1900 8888</h5>
                  </div>
                </div>
              </Col>

              {/* Bên phải: Nội dung chính */}
              <Col md={8}>
                <Card.Body className="p-4 p-lg-5">
                  <Tabs activeKey={tab} onSelect={(k) => setTab(k)} justify>
                    <Tab eventKey="create" title="📅 ĐẶT BÀN NGAY">
                      <div className="pt-3">
                        {error && <Alert variant="danger" className="border-0 rounded-3">{error}</Alert>}

                        {result ? (
                          <div className="text-center py-4">
                            <div className="mb-4 display-4 text-success">✅</div>
                            <h4 className="fw-bold mb-4">Đặt bàn thành công!</h4>
                            <div className="bg-light p-4 rounded-4 text-start mb-4">
                              <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Vị trí bàn:</span>
                                <span className="fw-bold text-dark">{result.tableName}</span>
                              </div>
                              <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Thời gian:</span>
                                <span className="fw-bold text-dark">{new Date(result.bookingTime).toLocaleString('vi-VN')}</span>
                              </div>
                              <div className="d-flex justify-content-between">
                                <span className="text-muted">Trạng thái:</span>
                                {renderStatus(result.status)}
                              </div>

                            </div>
                            <Button variant="outline-dark" className="rounded-pill px-4" onClick={() => setResult(null)}>
                              Đặt thêm bàn khác
                            </Button>
                          </div>
                        ) : (
                          <Form onSubmit={handleSubmit}>
                            <Row className="g-3">
                              <Col md={6}>
                                <Form.Group>
                                  <Form.Label>Tên khách hàng</Form.Label>
                                  <Form.Control name="customerName" placeholder="Ví dụ: Nguyễn Văn A" required onChange={handleChange} />
                                </Form.Group>
                              </Col>
                              <Col md={6}>
                                <Form.Group>
                                  <Form.Label>Số điện thoại</Form.Label>
                                  <Form.Control name="customerPhone" placeholder="0909xxxxxx" required onChange={handleChange} />
                                </Form.Group>
                              </Col>
                              <Col md={6}>
                                <Form.Group>
                                  <Form.Label>Ngày & giờ đến</Form.Label>
                                  <Form.Control type="datetime-local" name="bookingTime" required onChange={handleChange} />
                                </Form.Group>
                              </Col>
                              <Col md={6}>
                                <Form.Group>
                                  <Form.Label>Số lượng khách</Form.Label>
                                  <Form.Control type="number" min={1} name="numberOfGuests" value={form.numberOfGuests} onChange={handleChange} />
                                </Form.Group>
                              </Col>
                              <Col md={12}>
                                <Form.Group>
                                  <Form.Label>Ghi chú đặc biệt</Form.Label>
                                  <Form.Control as="textarea" rows={3} name="note" placeholder="Yêu cầu riêng, dị ứng, sinh nhật..." onChange={handleChange} />
                                </Form.Group>
                              </Col>
                            </Row>
                            <Button type="submit" className="w-100 mt-4 rounded-3 btn-submit text-white" disabled={loading}>
                              {loading ? "ĐANG XỬ LÝ..." : "XÁC NHẬN ĐẶT BÀN"}
                            </Button>
                          </Form>
                        )}
                      </div>
                    </Tab>

                    <Tab eventKey="lookup" title="🔍 TRA CỨU ĐƠN">
                      <div className="pt-3">
                        <InputGroup className="mb-4 shadow-sm rounded-3 overflow-hidden">
                          <Form.Control
                            className="border-0 bg-light"
                            placeholder="Nhập số điện thoại để tìm kiếm..."
                            onChange={(e) => setLookupPhone(e.target.value)}
                          />
                          <Button variant="dark" className="px-4" onClick={handleLookup}>
                            Tìm kiếm
                          </Button>
                        </InputGroup>

                        <div className="table-responsive">
                          <Table hover>
                            <thead>
                              <tr>
                                <th>Bàn</th>
                                <th>Thời gian</th>
                                <th>Khách</th>
                                <th>Trạng thái</th>
                              </tr>
                            </thead>
                            <tbody>
                              {bookings.length === 0 ? (
                                <tr>
                                  <td colSpan="4" className="text-center py-5 text-muted">
                                    Không tìm thấy dữ liệu đặt bàn
                                  </td>
                                </tr>
                              ) : (
                                bookings.map((b) => (
                                  <tr key={b.bookingId}>
                                    <td className="fw-bold">{b.tableName}</td>
                                    <td>{new Date(b.bookingTime).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}</td>
                                    <td>{b.numberOfGuests} người</td>
                                    <td>{renderStatus(b.status)}
                                      {result?.bookingId && (
                                        <Button
                                          variant="outline-danger"
                                          size="sm"
                                          className="px-3 rounded-pill fw-semibold"
                                          onClick={() => handleCancelBooking(b.bookingId)}
                                        >
                                          ❌ Hủy
                                        </Button>
                                      )}
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </Table>
                        </div>
                      </div>
                    </Tab>
                  </Tabs>
                </Card.Body>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default BookingPage;