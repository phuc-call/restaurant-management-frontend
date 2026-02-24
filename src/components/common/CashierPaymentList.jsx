import React, { useState, useEffect } from "react";
import { Row, Col, Spinner, Card, Modal, Button } from "react-bootstrap";
import { getCashierPayments } from "../../service/paymentService";
import {
  connectCashierSocket,
  disconnectCashierSocket,
} from "../../service/cashierSocket";
import CashierPaymentCard from "./CashierPaymentCard";
import CashierPaymentModal from "./CashierPaymentModal";
import { printOrderBill } from "../../service/OrderService";


const CashierPaymentList = ({ onDeleteCart, onError }) => {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCart, setSelectedCart] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [invoice, setInvoice] = useState(null);


  useEffect(() => {
    loadCarts();

    const handleSocketEvent = (payload) => {
      const { event } = payload;
      if (event === "CART_CANCELLED" || event === "CART_AUTO_CANCELLED") {
        const cartId = payload.cartId;
        if (!cartId) return;

        setCarts(prev =>
          prev.filter(c => c.cartId !== cartId)
        );
        return;
      }
      if (event === "PAY_MERGED_CARTS") {
        const mergedCartIds = payload.data?.mergedCartIds || [];
        setCarts(prev =>
          prev.filter(c => !mergedCartIds.includes(c.cartId))
        );
        return;
      }




      const data = payload.data;
      if (!data?.cartId) return;

      if (event === "CART_READY_TO_PAY" || event === "CART_UPDATED") {
        setCarts(prev => {
          const exists = prev.some(c => c.cartId === data.cartId);
          return exists
            ? prev.map(c =>
              c.cartId === data.cartId ? { ...c, ...data } : c
            )
            : [data, ...prev];
        });
      }
    };

    connectCashierSocket(handleSocketEvent);

    return () => {
      disconnectCashierSocket();
    };
  }, []);

  const loadCarts = async () => {
    try {
      setLoading(true);
      const res = await getCashierPayments({
        pageNumber: 0,
        pageSize: 20,
        sortBy: "updatedAt",
        sortOrder: "desc",
      });
      setCarts(res.data.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenPayment = (cart) => {
    setSelectedCart(cart);
    setShowPaymentModal(true);
  };

  const handleClosePayment = () => {
    setShowPaymentModal(false);
    setSelectedCart(null);
  };

  const handlePaymentSuccess = () => {
    loadCarts();
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <div className="mt-3 text-muted">Đang tải danh sách...</div>
      </div>
    );
  }

  if (carts.length === 0 && !invoice) {
  return (
    <Card className="shadow-sm">
      <Card.Body className="text-center py-5">
        <div style={{ fontSize: "3rem", opacity: 0.3 }}>📋</div>
        <div className="mt-3 text-muted">Không có đơn chờ thanh toán</div>
      </Card.Body>
    </Card>
  );
}


  return (
    <>
      <Row className="g-4">
        {carts.map(cart => (
         <Col key={cart.cartId} xl={3} lg={4} md={6}>
            <CashierPaymentCard
              cart={cart}
              allCarts={carts}
              onOpenPayment={handleOpenPayment}
              onDeleteCart={onDeleteCart}
              onMergedSuccess={setInvoice}
              onError={onError}
            />
          </Col>
        ))}
      </Row>

      {/* Payment Modal */}
      <CashierPaymentModal
        show={showPaymentModal}
        onHide={handleClosePayment}
        cart={selectedCart}
        onPaymentSuccess={handlePaymentSuccess}
      />
      {invoice && (
        <Modal show centered size="md">
          <Modal.Body className="text-center py-4">
            <h5 className="fw-bold text-success">
              THANH TOÁN THÀNH CÔNG
            </h5>

            <div className="my-3">
              <div>Tổng tiền: <b>{invoice.totalAmount.toLocaleString()} ₫</b></div>
              <div>Tiền thối: <b>{invoice.changeAmount.toLocaleString()} ₫</b></div>
            </div>

            <Button
              variant="outline-primary"
              className="me-2"
              onClick={() => printOrderBill(invoice.orderId)}
            >
              Xuất hóa đơn PDF
            </Button>

            <Button variant="secondary" onClick={() => setInvoice(null)}>
              Đóng
            </Button>
          </Modal.Body>
        </Modal>
      )}

    </>
  );
};

export default CashierPaymentList;