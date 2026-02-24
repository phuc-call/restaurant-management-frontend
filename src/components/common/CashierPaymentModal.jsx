import React, { useState, useEffect } from "react";
import { Modal, Button, Spinner, Table, Form, InputGroup } from "react-bootstrap";
import { getPaymentDetail, payCash } from "../../service/paymentService";
import { printOrderBill } from "../../service/OrderService";
import {
  connectCashierSocket,
  disconnectCashierSocket,
} from "../../service/cashierSocket";

const CashierPaymentModal = ({ show, onHide, cart, onPaymentSuccess }) => {
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [cashReceived, setCashReceived] = useState("");
  const [processing, setProcessing] = useState(false);
  const [invoice, setInvoice] = useState(null);

  // Load chi tiết món khi modal mở
  useEffect(() => {
    if (show && cart) {
      setLoadingItems(true);
      setItems([]);
      setCashReceived("");
      setInvoice(null);

      getPaymentDetail(cart.cartId)
        .then(res => {
          setItems(res.data || []);
        })
        .catch(err => {
          console.error(err);
          alert("Không thể tải chi tiết món");
        })
        .finally(() => {
          setLoadingItems(false);
        });
    }
  }, [show, cart]);

  // Realtime update cho món ăn
  useEffect(() => {
    if (!show || !cart) return;

    connectCashierSocket(({ event, data }) => {
      if (event === "PAYMENT_DETAIL" && data?.paymentId === cart.cartId) {
        setItems(data.items || []);
      }
    });

    return () => disconnectCashierSocket();
  }, [show, cart]);

  const handlePayment = async () => {
    if (!cashReceived || Number(cashReceived) <= 0) {
      alert("Nhập số tiền khách đưa");
      return;
    }

    try {
      setProcessing(true);
      const res = await payCash(cart.cartId, cashReceived);
      setInvoice(res);

      // Reset sau 3 giây

    } catch (err) {
      alert(err.response?.data?.message || "Thanh toán thất bại");
    } finally {
      setProcessing(false);
    }
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.subTotal || 0), 0);
  const changeAmount = cashReceived ? Number(cashReceived) - totalAmount : 0;
  const quickAmounts = [50000, 100000, 200000, 500000];

  if (!cart) return null;

  // Hiển thị thành công
  if (invoice) {
    return (
      <Modal show={show} onHide={onHide} centered size="md">
        <Modal.Body className="text-center py-4">
          <div style={{ fontSize: "3rem", color: "#28a745", marginBottom: "0.75rem" }}>✓</div>
          <h5 className="fw-bold text-success mb-2" style={{ fontSize: "1.1rem" }}>THANH TOÁN THÀNH CÔNG</h5>
          <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>{invoice.tableName}</p>

          <div className="bg-light p-3 rounded mb-3" style={{ display: "inline-block", minWidth: "250px" }}>
            <div className="mb-2">
              <small className="text-muted d-block mb-1" style={{ fontSize: "0.8rem" }}>Tổng tiền:</small>
              <div className="fw-bold" style={{ fontSize: "1.15rem" }}>{invoice.totalAmount?.toLocaleString()} ₫</div>
            </div>
            <div>
              <small className="text-muted d-block mb-1" style={{ fontSize: "0.8rem" }}>Tiền thối:</small>
              <div className="fw-bold text-success" style={{ fontSize: "1.5rem" }}>
                {invoice.changeAmount?.toLocaleString()} ₫
              </div>
            </div>
          </div>

          <div className="mb-3">
            <small className="text-muted" style={{ fontSize: "0.8rem" }}>Tự động đóng sau 3 giây...</small>
          </div>

          <div className="d-flex justify-content-center gap-2 mt-3">
            <Button
              variant="outline-primary"
              onClick={() => printOrderBill(invoice.orderId)}
            >
              📄 Xuất hóa đơn PDF
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                setInvoice(null);
                setCashReceived("");
                setItems([]);
                onHide();
                if (onPaymentSuccess) onPaymentSuccess();
              }}
            >
              Đóng
            </Button>
          </div>

        </Modal.Body>
      </Modal>
    );
  }

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton style={{ borderBottom: "2px solid #0d6efd", padding: "0.875rem 1rem" }}>
        <Modal.Title style={{ fontSize: "1.1rem", fontWeight: "600" }}>
          💳 Thanh toán - {cart.restaurantTable}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ maxHeight: "70vh", overflowY: "auto", padding: "1.25rem" }}>
        {loadingItems ? (
          <div className="text-center py-4">
            <Spinner animation="border" size="sm" variant="primary" />
            <div className="mt-2 text-muted small">Đang tải chi tiết...</div>
          </div>
        ) : (
          <>
            {/* Danh sách món */}
            <div className="mb-3">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.9rem" }}>Chi tiết đơn hàng</h6>
              {items.length > 0 ? (
                <>
                  <div style={{
                    maxHeight: "220px",
                    overflowY: "auto",
                    border: "1px solid #dee2e6",
                    borderRadius: "4px"
                  }}>
                    <Table className="mb-0" style={{ fontSize: "0.875rem" }}>
                      <thead className="bg-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                        <tr>
                          <th className="border-0" style={{ padding: "0.625rem 0.75rem", fontSize: "0.85rem" }}>Món</th>
                          <th className="border-0 text-center" style={{ padding: "0.625rem 0.75rem", width: "70px", fontSize: "0.85rem" }}>SL</th>
                          <th className="border-0 text-end" style={{ padding: "0.625rem 0.75rem", width: "110px", fontSize: "0.85rem" }}>Thành tiền</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map(i => (
                          <tr key={i.id}>
                            <td style={{ padding: "0.625rem 0.75rem" }}>{i.menuItemName}</td>
                            <td className="text-center" style={{ padding: "0.625rem 0.75rem" }}>{i.quantity}</td>
                            <td className="text-end fw-semibold" style={{ padding: "0.625rem 0.75rem" }}>
                              {(i.subTotal ?? 0).toLocaleString()} ₫
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                  <div className="bg-light p-2 mt-2 rounded">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold" style={{ fontSize: "0.95rem" }}>TỔNG CỘNG:</span>
                      <span className="text-danger fw-bold" style={{ fontSize: "1.25rem" }}>
                        {totalAmount.toLocaleString()} ₫
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted py-3 border rounded" style={{ fontSize: "0.875rem" }}>
                  Không có món nào
                </div>
              )}
            </div>

            {/* Form thanh toán */}
            {items.length > 0 && (
              <div className="border-top pt-3">
                <Form.Label className="fw-semibold mb-2" style={{ fontSize: "0.9rem" }}>
                  Tiền khách đưa
                </Form.Label>
                <InputGroup className="mb-2">
                  <Form.Control
                    type="number"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    placeholder="Nhập số tiền"
                    autoFocus
                    style={{

                      fontWeight: "600",
                      padding: "0.625rem 0.75rem"
                    }}
                  />
                  <InputGroup.Text style={{ fontSize: "1rem", fontWeight: "600" }}>
                    ₫
                  </InputGroup.Text>
                </InputGroup>

                {/* Nút nhập nhanh */}
                <div className="mb-3">
                  <small className="text-muted d-block mb-2" style={{ fontSize: "0.8rem" }}>Chọn nhanh:</small>
                  <div className="d-flex gap-2">
                    {quickAmounts.map(amount => (
                      <Button
                        key={amount}
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => setCashReceived(amount.toString())}
                        style={{ flex: 1, fontWeight: "600", fontSize: "0.85rem", padding: "0.5rem" }}
                      >
                        {amount >= 1000000 ? `${amount / 1000000}M` : `${amount / 1000}K`}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Tiền thối */}
                {cashReceived && (
                  <div
                    className={`p-2 mb-3 rounded ${changeAmount >= 0 ? 'bg-success' : 'bg-danger'} bg-opacity-10`}
                    style={{ border: `2px solid ${changeAmount >= 0 ? '#28a745' : '#dc3545'}` }}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-semibold" style={{ fontSize: "0.95rem" }}>Tiền thối:</span>
                      <span
                        className={`fw-bold ${changeAmount >= 0 ? 'text-success' : 'text-danger'}`}

                      >
                        {changeAmount >= 0 ? `${changeAmount.toLocaleString()} ₫` : "Chưa đủ"}
                      </span>
                    </div>
                  </div>
                )}

                {/* Button xác nhận */}
                <Button
                  variant="success"
                  className="w-100"
                  onClick={handlePayment}
                  disabled={processing || !cashReceived || changeAmount < 0}
                  style={{
                    fontWeight: "700",
                    fontSize: "1rem",
                    padding: "0.75rem"
                  }}
                >
                  {processing ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      ĐANG XỬ LÝ...
                    </>
                  ) : (
                    "✓ XÁC NHẬN THU TIỀN"
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default CashierPaymentModal;