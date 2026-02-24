import React, { useState, useEffect } from "react";
import { Card, Nav } from "react-bootstrap";
import CashierPaymentList from "../../components/common/CashierPaymentList";
import OrderForCustomer from "../../components/common/OrderForCustomer";
import "../../assets/css/PaymentScreem.css";
import DeleteCartConfirmModal from "../../components/common/DeleteCartConfirmModal"
import ToastMessage from "../../service/ToastMessage";
import {
  connectCashierRealtime,
  disconnectCashierRealtime,
} from "../../service/websocketService";
const CashierPaymentScreen = () => {
  const [activeTab, setActiveTab] = useState("payment");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCart, setSelectedCart] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });

  const handleDeleteCart = (cart) => {
    setSelectedCart(cart);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    connectCashierRealtime((data) => {
      console.log("📩 Received event:", data);

      if (data.event === "CART_STATUS_CHANGED") {
        const status = data.data?.status;

        if (status === "IN_PROGRESS") {
          setToast({
            show: true,
            message: "✅ Cart đã được gửi sang bếp thành công!",
            variant: "success",
          });
        }

        setRefreshTrigger(prev => prev + 1);
      }
    });

    return () => {
      disconnectCashierRealtime();
    };
  }, []);



  return (
    <div style={{ padding: "1.5rem", backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
      <div className="mb-4">
        <h4 className="fw-bold mb-3">💳 Quản lý thanh toán</h4>

        {/* Tab Navigation */}
        <Card className="shadow-sm">
          <Card.Body style={{ padding: "0.75rem 1.25rem" }}>
            <Nav variant="tabs" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
              <Nav.Item>
                <Nav.Link eventKey="payment">Thanh toán</Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="order">Order cho khách</Nav.Link>
              </Nav.Item>
            </Nav>
          </Card.Body>
        </Card>
      </div>

      {/* ===== CONTENT ===== */}
      {activeTab === "payment" ? (
        <CashierPaymentList
          onDeleteCart={handleDeleteCart}
           refreshTrigger={refreshTrigger}
          // ✅ NHẬN MESSAGE TỪ BACKEND → ĐẨY LÊN TOAST
          onError={(message) =>
            setToast({
              show: true,
              message,
              variant: "danger",
            })
          }
        />

      ) : (
        <OrderForCustomer />
      )}

      <DeleteCartConfirmModal
        show={showDeleteModal}
        cart={selectedCart}
        onHide={() => setShowDeleteModal(false)}
        onSuccess={() => {
          setShowDeleteModal(false);
          setSelectedCart(null);
        }}
      />
      {/* ===== GLOBAL TOAST (SERVICE) ===== */}
      <ToastMessage
        show={toast.show}
        message={toast.message}
        variant={toast.variant}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>

  );
};

export default CashierPaymentScreen;