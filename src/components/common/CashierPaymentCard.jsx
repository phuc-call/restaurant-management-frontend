import React, { useState } from "react";
import { Card, Badge, Dropdown } from "react-bootstrap";
import {
  CreditCard,
  Receipt,
  ThreeDotsVertical,
  Trash,
  PlusCircle,
  FileText,
  Layers,
  BoxArrowInRight,
} from "react-bootstrap-icons";
import CartFeatureComingSoonModal from "./CartFeatureComingSoonModal";
import "../../assets/css/PaymentScreen.css";
import CartNoteModal from "./CartNoteModal";
import AddCartItemModal from "./AddCartItemModal";
import { provisionalInvoice } from "../../service/cartService";
import MergeCartModal from "./MergeCartModal";
import { sendCartToKitchen } from "../../service/paymentService";
import CartItemNoteModal from "./CartItemNoteModal";

const CashierPaymentCard = ({
  cart,
  onOpenPayment,
  onDeleteCart,
  onMergedSuccess,
  allCarts,
  onError = () => {},
}) => {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [featureName] = useState("");
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showMergeModal, setShowMergeModal] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [itemNotes, setItemNotes] = useState({});
  const [showItemNoteModal, setShowItemNoteModal] = useState(false);

  const handleSendToKitchen = async () => {
    if (isSending) return;

    try {
      setIsSending(true);
      await sendCartToKitchen(cart.cartId);
      // ✅ Xóa alert, để parent handle qua websocket
    } catch (err) {
      const message =
        err?.response?.data?.message || "Không thể gửi cart sang bếp";
      onError(message);
    } finally {
      setIsSending(false);
    }
  };

  const renderStatus = (status) => {
    switch (status) {
      case "READY_TO_PAY":
        return (
          <Badge bg="warning" text="dark" className="status-badge">
            Chờ thu tiền
          </Badge>
        );
      case "ACTIVE":
        return (
          <Badge bg="info" className="status-badge">
            Đang hoạt động
          </Badge>
        );
      case "PAID":
        return (
          <Badge bg="success" className="status-badge">
            Đã thu
          </Badge>
        );
      case "IN_PROGRESS":
        return (
          <Badge bg="primary" className="status-badge">
            Đang chế biến
          </Badge>
        );
      case "ORDERING":
        return (
          <Badge bg="secondary" className="status-badge">
            Đang lựa món
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleProvisionalInvoice = async (cartId) => {
    try {
      const res = await provisionalInvoice(cartId);

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      // mở PDF trên tab mới
      window.open(url, "_blank");
    } catch (err) {
      alert("Không thể xuất hóa đơn tạm");
    }
  };

  return (
    <>
      <Card className="payment-card shadow-sm h-100 border-0">
        <Card.Body className="card-body-custom d-flex flex-column justify-content-between">
          {/* Header */}
          <div className="card-header-custom">
            <div className="table-info">
              <h5>
                {cart.restaurantTable} / {cart.floops ? cart.floops : "Null"}
              </h5>
              <small>
                {new Date(cart.updatedAt).toLocaleString("vi-VN", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </small>
            </div>
            {renderStatus(cart.status)}
          </div>

          {/* Tổng tiền */}
          <div className="price-section">
            <div className="price-label">Tổng tiền</div>
            <div className="price-value">
              {cart.totalPrice?.toLocaleString()} ₫
            </div>
          </div>

          {/* Action Bar */}
          <div className="action-bar">
            {/* Icon Thanh toán */}
            <div
              className="icon-action icon-payment"
              onClick={() => onOpenPayment(cart)}
              title="Thanh toán"
            >
              <CreditCard size={16} />
            </div>

            <div
              className="icon-action icon-merge"
              title="Gộp cart (thanh toán chung)"
              onClick={() => setShowMergeModal(true)}
            >
              <Layers size={16} />
            </div>

            {cart.status === "ORDERING" && (
              <div
                className={`icon-action icon-kitchen ${isSending ? "icon-disabled" : ""}`}
                title={isSending ? "Đang gửi..." : "Gửi bếp"}
                onClick={handleSendToKitchen}
                style={{
                  cursor: isSending ? "not-allowed" : "pointer",
                  opacity: isSending ? 0.5 : 1,
                }}
              >
                <BoxArrowInRight size={16} />
              </div>
            )}

            {cart.status === "IN_PROGRESS" && (
              <div className="icon-action icon-disabled" title="Đã gửi bếp">
                <BoxArrowInRight size={16} />
              </div>
            )}

            {/* Dropdown Menu */}
            <Dropdown align="end" container="body">
              <Dropdown.Toggle
                as="div"
                className="icon-action icon-menu"
                id={`dropdown-${cart.id}`}
              >
                <ThreeDotsVertical size={16} />
              </Dropdown.Toggle>

              <Dropdown.Menu
                className="custom-dropdown-menu"
                style={{ zIndex: 9999 }}
              >
                <Dropdown.Item
                  onClick={() => setShowAddItemModal(true)}
                  className="custom-dropdown-item"
                >
                  <PlusCircle size={14} />
                  Thêm món
                </Dropdown.Item>

                <Dropdown.Item
                  onClick={() => handleProvisionalInvoice(cart.cartId)}
                  className="custom-dropdown-item"
                >
                  <Receipt size={14} />
                  Xuất hóa đơn tạm
                </Dropdown.Item>

                <Dropdown.Item
                  onClick={() => setShowNoteModal(true)}
                  className="custom-dropdown-item"
                >
                  <FileText size={14} />
                  Thêm chú thích
                </Dropdown.Item>

                <Dropdown.Item
                  onClick={() => setShowItemNoteModal(true)}
                  className="custom-dropdown-item"
                >
                  <FileText size={14} />
                  Ghi chú từng món
                </Dropdown.Item>

                <Dropdown.Divider />

                <Dropdown.Item
                  onClick={() => onDeleteCart(cart)}
                  className="custom-dropdown-item text-danger"
                >
                  <Trash size={14} />
                  Xóa cart
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Card.Body>
      </Card>

      {/* Modal Coming Soon */}
      <CartFeatureComingSoonModal
        show={showComingSoon}
        featureName={featureName}
        onHide={() => setShowComingSoon(false)}
      />
      <CartNoteModal
        show={showNoteModal}
        cart={cart}
        onHide={() => setShowNoteModal(false)}
        onSaveNotes={(notes) => setItemNotes(notes)}
      />
      <AddCartItemModal
        show={showAddItemModal}
        cart={cart}
        onHide={() => setShowAddItemModal(false)}
      />
      <MergeCartModal
        show={showMergeModal}
        onHide={() => {
          setShowMergeModal(false);
        }}
        carts={allCarts}
        masterCart={cart}
        onError={onError}
        onMergedSuccess={onMergedSuccess}
      />
      <CartItemNoteModal
  show={showItemNoteModal}
  cartId={cart.cartId}
  onHide={() => setShowItemNoteModal(false)}
/>
    </>
  );
};

export default CashierPaymentCard;
