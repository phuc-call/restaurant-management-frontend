import { connectCashierSocket, disconnectCashierSocket } from "../../service/cashierSocket";
import React, { useState, useEffect } from "react";
import { Card, Button, Row, Col, ListGroup, Alert } from "react-bootstrap";

import { requestReadyToPay } from "../../service/paymentService";

import cashIcon from "../../assets/icons/give-money.png";
import vnpayLogo from "../../assets/icons/credit-card.png";

const MenuCart = ({
  cart,
  cartId,
  setCart,
  setCartTotal,
  addToCart,
  removeFromCart,
  cartTotal,
  clearCart,
  onPayVnpay,
  tableId,
  deleteItem,
}) => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    variant: "danger",
  });
  const [requestedPay, setRequestedPay] = useState(false);

  useEffect(() => {
    if (!tableId) return;

    connectCashierSocket((message) => {
      const payload = JSON.parse(message.body);
      const { event, data } = payload;

      if (event === "CART_UPDATED" && data.tableId === tableId) {
        setCart(data.items || []);
        setCartTotal(data.totalPrice || 0);
      }

      if (event === "CART_READY_TO_PAY" && data.tableId === tableId) {
        console.log("READY_TO_PAY CONFIRMED:", data);

        setToast({
          show: true,
          message: "Đã gửi yêu cầu thanh toán, vui lòng chờ nhân viên",
          variant: "success",
        });
      }

      if (event === "CASH_PAID" && data.tableId === tableId) {
        console.log("PAYMENT DONE:", data);

        setCart([]);
        setCartTotal(0);

        setToast({
          show: true,
          message: "Thanh toán thành công. Cảm ơn quý khách!",
          variant: "success",
        });
      }
    });

    return () => disconnectCashierSocket();
  }, [tableId, setCart, setCartTotal]);

  const handlePayCash = async () => {
    if (!cart || cart.length === 0) {
      setToast({
        show: true,
        message: "Giỏ hàng trống",
        variant: "danger",
      });
      return;
    }

    if (!cartId) {
      setToast({
        show: true,
        message: "Không xác định được giỏ hàng",
        variant: "danger",
      });
      return;
    }

    try {
      setLoading(true);
      await requestReadyToPay(cartId);

      setRequestedPay(true);

      setToast({
        show: true,
        message: "Đã gửi yêu cầu thanh toán tới quầy",
        variant: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message:
          err?.response?.data?.message ||
          "Không thể gửi yêu cầu thanh toán",
        variant: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {toast.show && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            minWidth: "350px",
            background: toast.variant === "success" 
              ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
              : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            color: "#fff",
            padding: "16px 24px",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            fontSize: "0.95rem",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <span>{toast.message}</span>
          <button
            onClick={() => setToast({ ...toast, show: false })}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "1.5rem",
              cursor: "pointer",
              marginLeft: "12px"
            }}
          >
            ×
          </button>
        </div>
      )}

      <div 
        style={{
          background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
          borderRadius: "20px",
          border: "1px solid #333",
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)"
        }}
      >
        {/* HEADER */}
        <div
          className="py-4 px-4 text-center"
          style={{ 
            background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
            color: "#000",
          
          }}
        >
          <div className="d-flex align-items-center justify-content-between">
            <span className="fw-bold" style={{ fontSize: "1.2rem", letterSpacing: "0.5px" }}>
              GIỎ HÀNG
            </span>
            {totalItems > 0 && (
              <span 
                className="badge"
                style={{ 
                  backgroundColor: "#000",
                  color: "#fbbf24",
                  fontSize: "0.9rem",
                  padding: "8px 16px",
                  fontWeight: "700"
                }}
              >
                {totalItems} món
              </span>
            )}
          </div>
        </div>

        {/* CART ITEMS */}
        <div style={{ maxHeight: "500px", overflowY: "auto" }}>
          {cart.length === 0 && (
            <div className="text-center py-5" style={{ padding: "60px 20px" }}>
              <div style={{ fontSize: "4rem", opacity: 0.2 }}>🍽️</div>
              <p className="mt-3 mb-0" style={{ color: "#666", fontSize: "1rem" }}>
                Chưa có món nào trong giỏ
              </p>
            </div>
          )}

          {cart.map((item, index) => (
            <div
              key={item.cartItemId}
              className="p-4"
              style={{ 
                backgroundColor: index % 2 === 0 ? "#1a1a1a" : "#242424",
                borderBottom: "1px solid #333",
                transition: "background 0.2s"
              }}
            >
              <Row className="align-items-center g-3">
                {/* ITEM INFO */}
                <Col xs={12}>
                  <div className="d-flex justify-content-between align-items-start">
                    <div style={{ flex: 1, paddingRight: "12px" }}>
                      <div 
                        className="fw-semibold mb-2" 
                        style={{ 
                          fontSize: "1rem", 
                          color: "#fff",
                          lineHeight: 1.4
                        }}
                      >
                        {index + 1}. {item.name}
                      </div>
                      <div 
                        className="fw-bold" 
                        style={{ 
                          fontSize: "0.95rem",
                          color: "#fbbf24"
                        }}
                      >
                        {item.price.toLocaleString()} đ / món
                      </div>
                    </div>
                    
                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => deleteItem(item.cartItemId)}
                      style={{ 
                        background: "#ef4444",
                        border: "none",
                        color: "#fff",
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        fontSize: "1.2rem",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#dc2626";
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#ef4444";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </Col>

                {/* QUANTITY CONTROLS */}
                <Col xs={12}>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        onClick={() => removeFromCart(item)}
                        style={{ 
                          width: "40px", 
                          height: "40px", 
                          padding: 0,
                          borderRadius: "10px",
                          backgroundColor: "#333",
                          border: "1px solid #444",
                          color: "#fff",
                          fontSize: "1.3rem",
                          cursor: "pointer",
                          transition: "all 0.2s",
                          fontWeight: "bold"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#444";
                          e.currentTarget.style.borderColor = "#555";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "#333";
                          e.currentTarget.style.borderColor = "#444";
                        }}
                      >
                        −
                      </button>

                      <div 
                        className="fw-bold text-center" 
                        style={{ 
                          fontSize: "1.2rem",
                          color: "#fbbf24",
                          minWidth: "60px",
                          backgroundColor: "#0a0a0a",
                          padding: "10px 20px",
                          borderRadius: "10px",
                          border: "1px solid #333"
                        }}
                      >
                        {item.qty}
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        style={{ 
                          width: "40px", 
                          height: "40px", 
                          padding: 0,
                          borderRadius: "10px",
                          background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                          border: "none",
                          color: "#000",
                          fontSize: "1.3rem",
                          fontWeight: "bold",
                          cursor: "pointer",
                          transition: "all 0.2s"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.1)";
                          e.currentTarget.style.boxShadow = "0 4px 12px rgba(251, 191, 36, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        +
                      </button>
                    </div>

                    <div 
                      className="fw-bold" 
                      style={{ 
                        fontSize: "1.1rem",
                        color: "#10b981"
                      }}
                    >
                      {(item.subTotal ?? 0).toLocaleString()} đ

                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          ))}
        </div>

        {/* FOOTER - TOTAL & PAYMENT */}
        <div className="p-4" style={{ backgroundColor: "#0a0a0a" }}>
          {/* TOTAL */}
          <div 
            className="d-flex justify-content-between align-items-center mb-4 p-4"
            style={{ 
              background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
              borderRadius: "16px",
              border: "2px solid #fbbf24",
              boxShadow: "0 4px 16px rgba(251, 191, 36, 0.2)"
            }}
          >
            <span className="fw-bold" style={{ color: "#fbbf24" }}>
              TỔNG CỘNG
            </span>
            <span className="fw-bold" style={{ fontSize: "1rem", color: "white" }}>
              {cartTotal.toLocaleString()} đ
            </span>
          </div>

          {/* PROMO NOTICE */}
          {cart.length > 0 && (
            <div 
              className="mb-3 p-3 text-center"
              style={{ 
                backgroundColor: "#1a1a1a",
                borderRadius: "10px",
                border: "1px solid #333",
                fontSize: "0.85rem",
                color: "#888"
              }}
            >
              💡 Click <span style={{ color: "#fbbf24", fontWeight: "600" }}>Thông báo</span> để gọi nhân viên hỗ trợ
            </div>
          )}

          {/* PAYMENT BUTTONS */}
          <button
            className="w-100 mb-3 fw-bold d-flex align-items-center justify-content-center gap-3"
            onClick={onPayVnpay}
            disabled={cart.length === 0}
            style={{ 
              padding: "16px",
              borderRadius: "14px",
              fontSize: "1.05rem",
              border: "none",
              background: cart.length > 0 
                ? "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)"
                : "#2d2d2d",
              color: cart.length > 0 ? "#000" : "#666",
              boxShadow: cart.length > 0 ? "0 6px 24px rgba(251, 191, 36, 0.4)" : "none",
              transition: "all 0.3s",
              cursor: cart.length > 0 ? "pointer" : "not-allowed",
              letterSpacing: "0.5px"
            }}
            onMouseEnter={(e) => {
              if (cart.length > 0) {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(251, 191, 36, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (cart.length > 0) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 24px rgba(251, 191, 36, 0.4)";
              }
            }}
          >
            <img src={vnpayLogo} alt="vnpay" width={32} height={32} />
            THANH TOÁN VNPAY
          </button>

          <button
            className="w-100 fw-bold d-flex align-items-center justify-content-center gap-3"
            onClick={handlePayCash}
            disabled={loading || cart.length === 0}
            style={{ 
              padding: "16px",
              borderRadius: "14px",
              fontSize: "1.05rem",
              border: "2px solid",
              borderColor: cart.length > 0 ? "#10b981" : "#333",
              background: "transparent",
              color: cart.length > 0 ? "#10b981" : "#666",
              transition: "all 0.3s",
              cursor: cart.length > 0 && !loading ? "pointer" : "not-allowed",
              letterSpacing: "0.5px"
            }}
            onMouseEnter={(e) => {
              if (cart.length > 0 && !loading) {
                e.currentTarget.style.backgroundColor = "#10b981";
                e.currentTarget.style.color = "#000";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(16, 185, 129, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (cart.length > 0 && !loading) {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#10b981";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }
            }}
          >
            <img src={cashIcon} alt="cash" width={32} height={32} />
            {loading ? "ĐANG XỬ LÝ..." : "THANH TOÁN TIỀN MẶT"}
          </button>
        </div>
      </div>
    </>
  );
};

export default MenuCart;