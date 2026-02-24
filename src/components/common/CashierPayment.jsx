import React, { useState, useEffect } from "react";
import { Card, Button, Form, Table, Spinner, InputGroup, Row, Col } from "react-bootstrap";
import { payCash } from "../../service/paymentService";
import { printOrderBill } from "../../service/OrderService";
import { getPaymentDetail } from "../../service/paymentService";
import {
  connectCashierSocket,
  disconnectCashierSocket,
} from "../../service/cashierSocket";

const CashierPayment = ({ cartId }) => {
  const [cashReceived, setCashReceived] = useState("");
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(false);

  // LOAD DETAIL
  useEffect(() => {
    if (cartId == null) return;

    setLoadingItems(true);
    getPaymentDetail(cartId)
      .then(res => {
        setItems(res.data || []);
      })
      .finally(() => setLoadingItems(false));
  }, [cartId]);

  // REALTIME
  useEffect(() => {
    if (cartId == null) return;

    connectCashierSocket(({ event, data }) => {
      if (event === "PAYMENT_DETAIL" && data?.paymentId === cartId) {
        setItems(data.items || []);
      }
    });

    return () => disconnectCashierSocket();
  }, [cartId]);

  const handlePayCash = async () => {
    if (!cashReceived || Number(cashReceived) <= 0) {
      alert("Nhập số tiền khách đưa");
      return;
    }

    try {
      setLoading(true);
      const res = await payCash(cartId, cashReceived);
      setInvoice(res);
      
      // Reset sau 3 giây
      setTimeout(() => {
        setInvoice(null);
        setCashReceived("");
        setItems([]);
      }, 3000);
    } catch (err) {
      alert(err.response?.data?.message || "Thanh toán thất bại");
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.subTotal || 0), 0);
  const changeAmount = cashReceived ? Number(cashReceived) - totalAmount : 0;
  const quickAmounts = [50000, 100000, 200000, 500000, 1000000];

  if (invoice) {
    return (
      <Card className="shadow-sm h-100" style={{ borderTop: "4px solid #28a745" }}>
        <Card.Body style={{ padding: "1.5rem", maxHeight: "calc(100vh - 140px)", overflowY: "auto" }}>
          <div className="text-center mb-4">
            <div style={{ fontSize: "3rem", color: "#28a745" }}>✓</div>
            <h5 className="fw-bold text-success mb-0">THANH TOÁN THÀNH CÔNG</h5>
      
          </div>

          <div className="bg-light p-3 mb-3" style={{ borderRadius: "8px" }}>
            <Row>
              <Col xs={6}>
                <small className="text-muted d-block mb-1">Bàn</small>
                <div className="fw-bold">{invoice.tableName}</div>
              </Col>
              <Col xs={6}>
                <small className="text-muted d-block mb-1">Thu ngân</small>
                <div className="fw-bold">{invoice.cashierName}</div>
              </Col>
            </Row>
            <div className="mt-2">
              <small className="text-muted">
                {new Date(invoice.paidAt).toLocaleString("vi-VN")}
              </small>
            </div>
          </div>

          <div style={{ maxHeight: "250px", overflowY: "auto" }} className="mb-3">
            <Table size="sm" bordered className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>Món</th>
                  <th style={{ width: "50px" }} className="text-center">SL</th>
                  <th style={{ width: "100px" }} className="text-end">Tiền</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map(i => (
                  <tr key={i.id}>
                    <td>{i.menuItemName}</td>
                    <td className="text-center">{i.quantity}</td>
                    <td className="text-end">{i.totalPrice.toLocaleString()} ₫</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <div className="border-top pt-3">
            <div className="d-flex justify-content-between mb-2">
              <span>Tổng tiền:</span>
              <span className="fw-bold">{invoice.totalAmount.toLocaleString()} ₫</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Khách đưa:</span>
              <span className="fw-bold">{invoice.cashReceived.toLocaleString()} ₫</span>
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span className="fw-bold">Tiền thối:</span>
              <span className="text-success fw-bold fs-5">
                {invoice.changeAmount.toLocaleString()} ₫
              </span>
            </div>

            <Button
              variant="outline-primary"
              className="w-100"
              size="lg"
              onClick={() => printOrderBill(invoice.orderId)}
            >
              📄 Xuất hóa đơn PDF
            </Button>
          </div>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm h-100" style={{ borderTop: "4px solid #0d6efd" }}>
      <Card.Header className="bg-white border-bottom" style={{ padding: "1rem 1.25rem" }}>
        <h6 className="mb-0 fw-bold text-uppercase" style={{ letterSpacing: "0.5px", fontSize: "0.875rem" }}>
          💳 Thanh toán tiền mặt
        </h6>
      </Card.Header>

      <Card.Body style={{ padding: "1.5rem", maxHeight: "calc(100vh - 200px)", overflowY: "auto" }}>
        {/* Chi tiết món */}
        <div className="mb-4">
          <h6 className="fw-bold mb-3" style={{ fontSize: "0.9rem", color: "#495057" }}>
            Chi tiết đơn hàng
          </h6>
          {loadingItems ? (
            <div className="text-center py-4">
              <Spinner animation="border" size="sm" variant="primary" />
              <div className="mt-2 text-muted small">Đang tải món...</div>
            </div>
          ) : items.length > 0 ? (
            <>
              <div style={{ maxHeight: "250px", overflowY: "auto", border: "1px solid #dee2e6", borderRadius: "4px" }}>
                <Table size="sm" className="mb-0" style={{ fontSize: "0.875rem" }}>
                  <thead className="bg-light" style={{ position: "sticky", top: 0 }}>
                    <tr>
                      <th className="border-0" style={{ padding: "0.75rem" }}>Món</th>
                      <th className="border-0 text-center" style={{ padding: "0.75rem", width: "60px" }}>SL</th>
                      <th className="border-0 text-end" style={{ padding: "0.75rem", width: "100px" }}>Đơn giá</th>
                      <th className="border-0 text-end" style={{ padding: "0.75rem", width: "110px" }}>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map(i => (
                      <tr key={i.id}>
                        <td style={{ padding: "0.75rem" }}>{i.menuItemName}</td>
                        <td className="text-center" style={{ padding: "0.75rem" }}>{i.quantity}</td>
                        <td className="text-end" style={{ padding: "0.75rem" }}>
                          {(i.unitPrice ?? 0).toLocaleString()}
                        </td>
                        <td className="text-end fw-semibold" style={{ padding: "0.75rem" }}>
                          {(i.subTotal ?? 0).toLocaleString()} ₫
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              <div className="bg-light p-3 mt-2" style={{ borderRadius: "4px" }}>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold">TỔNG CỘNG:</span>
                  <span className="text-danger fw-bold fs-4">
                    {totalAmount.toLocaleString()} ₫
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-muted py-3 border" style={{ borderRadius: "4px" }}>
              Không có món nào
            </div>
          )}
        </div>

        {/* Form nhập tiền */}
        <div className="mb-3">
          <Form.Label className="fw-semibold mb-2">Tiền khách đưa</Form.Label>
          <InputGroup size="lg">
            <Form.Control
              type="number"
              value={cashReceived}
              onChange={(e) => setCashReceived(e.target.value)}
              placeholder="Nhập số tiền"
              autoFocus
              style={{ 
                
                fontWeight: "600",
                padding: "0.75rem 1rem",
                borderRight: "none"
              }}
            />
            <InputGroup.Text style={{ 
             
              fontWeight: "600",
              backgroundColor: "#f8f9fa",
              borderLeft: "none"
            }}>
              ₫
            </InputGroup.Text>
          </InputGroup>
        </div>

        {/* Nút nhập nhanh */}
        <div className="mb-3">
          <small className="text-muted d-block mb-2">Chọn nhanh:</small>
          <div className="d-flex gap-2 flex-wrap">
            {quickAmounts.map(amount => (
              <Button
                key={amount}
                variant="outline-secondary"
                size="sm"
                onClick={() => setCashReceived(amount.toString())}
                style={{ 
                  flex: "1 1 auto",
                  minWidth: "80px",
                  fontWeight: "600",
                  fontSize: "0.875rem"
                }}
              >
                {amount >= 1000000 ? `${amount/1000000}M` : `${amount/1000}K`}
              </Button>
            ))}
          </div>
        </div>

        {/* Hiển thị tiền thối */}
        {cashReceived && (
          <div 
            className={`p-3 mb-3 ${changeAmount >= 0 ? 'bg-success' : 'bg-danger'} bg-opacity-10`}
            style={{ borderRadius: "4px", border: `2px solid ${changeAmount >= 0 ? '#28a745' : '#dc3545'}` }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-semibold">Tiền thối:</span>
              <span 
                className={`fw-bold fs-4 ${changeAmount >= 0 ? 'text-success' : 'text-danger'}`}
              >
                {changeAmount >= 0 ? `${changeAmount.toLocaleString()} ₫` : "Chưa đủ tiền"}
              </span>
            </div>
          </div>
        )}

        {/* Button thanh toán */}
        <Button
          variant="success"
          className="w-100"
          size="lg"
          onClick={handlePayCash}
          disabled={loading || !cashReceived || changeAmount < 0}
          style={{ 
            fontWeight: "700",
            fontSize: "1.1rem",
            padding: "0.875rem",
            letterSpacing: "0.5px"
          }}
        >
          {loading ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              ĐANG XỬ LÝ...
            </>
          ) : (
            "✓ XÁC NHẬN THU TIỀN"
          )}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default CashierPayment;