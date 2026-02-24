import React, { useEffect, useState } from "react";
import { Modal, Button, ListGroup, Form } from "react-bootstrap";
import { PencilSquare } from "react-bootstrap-icons";
import axiosClient from "../../service/axiosClient";
import ToastMessage from "../../service/ToastMessage";

const API = "http://localhost:8080/api";

const CartItemNoteModal = ({ show, cartId, onHide }) => {
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [note, setNote] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    if (!show || !cartId) return;

    axiosClient
      .get(`${API}/public/carts/${cartId}/items/note`)
      .then(res => setItems(res.data))
      .catch(err =>
        setToast({
          show: true,
          message: err?.response?.data?.message || "Không tải được danh sách món"
        })
      );
  }, [show, cartId]);

  const handleEdit = (item) => {
    setEditingId(item.cartItemId);
    setNote(item.note || "");
  };

  const handleSave = async (cartItemId) => {
    try {
      await axiosClient.patch(
        `${API}/public/cart-items/${cartItemId}/note`,
        { note }
      );

      setItems(prev =>
        prev.map(i =>
          i.cartItemId === cartItemId ? { ...i, note } : i
        )
      );

      setEditingId(null);
      setNote("");
    } catch (err) {
      setToast({
        show: true,
        message: err?.response?.data?.message || "Lưu ghi chú thất bại"
      });
    }
  };

  return (
    <>
      <Modal show={show} onHide={onHide} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Ghi chú từng món ăn</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <ListGroup variant="flush">
            {items.map(item => (
              <ListGroup.Item
                key={item.cartItemId}
                className="d-flex justify-content-between align-items-start"
              >
                <div className="flex-grow-1">
                  <b>{item.menuName}</b>

                  {editingId === item.cartItemId ? (
                    <Form.Control
                      className="mt-2"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Nhập ghi chú..."
                    />
                  ) : (
                    <div className="text-muted mt-1">
                      {item.note || "Chưa có ghi chú"}
                    </div>
                  )}
                </div>

                <div className="ms-3">
                  {editingId === item.cartItemId ? (
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleSave(item.cartItemId)}
                    >
                      Lưu
                    </Button>
                  ) : (
                    <PencilSquare
                      size={18}
                      style={{ cursor: "pointer" }}
                      onClick={() => handleEdit(item)}
                    />
                  )}
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>

      <ToastMessage
        show={toast.show}
        message={toast.message}
        onClose={() => setToast({ show: false, message: "" })}
      />
    </>
  );
};

export default CartItemNoteModal;