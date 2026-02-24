import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { noteCart } from "../../service/paymentService";

const CartNoteModal = ({ show, onHide, cart }) => {
  const [note, setNote] = useState(cart?.noteCart || "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!note.trim()) {
      alert("Vui lòng nhập ghi chú");
      return;
    }

    try {
      setLoading(true);
      await noteCart(cart.cartId, note);
      onHide();
    } catch (err) {
      alert(err.response?.data?.message || "Lưu ghi chú thất bại");
    } finally {
      setLoading(false);
    }
  };

  if (!cart) return null;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Ghi chú cho bàn {cart.restaurantTable}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group>
          <Form.Label>Nội dung ghi chú</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ví dụ: Khách dị ứng hành, lên món chậm..."
          />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Hủy
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={loading}>
          {loading ? "Đang lưu..." : "Lưu ghi chú"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CartNoteModal;
