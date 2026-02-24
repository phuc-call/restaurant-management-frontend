import React, {useState} from "react";
import { Modal, Button,Form } from "react-bootstrap";
import { hidePayment } from "../../service/paymentService";

const DeleteCartConfirmModal = ({ show, onHide, cart, onSuccess }) => {
    const [reason, setReason] = useState("CUSTOMER_LEFT");

    const DELETE_REASONS = [
        { value: "CUSTOMER_LEFT", label: "Khách bỏ bàn" },
        { value: "CUSTOMER_CHANGED_MIND", label: "Khách đổi ý" },
        { value: "ORDERED_BY_MISTAKE", label: "Nhập nhầm món" },
        { value: "TABLE_CHANGED", label: "Khách chuyển bàn" },
        { value: "DUPLICATE_ORDER", label: "Đơn bị trùng" },
        { value: "STAFF_CANCEL", label: "Nhân viên hủy" }
    ];

    if (!cart) return null;

    const handleDelete = async () => {
        try {
            await hidePayment(cart.cartId, reason);
            onHide();
            if (onSuccess) onSuccess();
        } catch (err) {
            alert(err.response?.data?.message || "Xóa cart thất bại");
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Xác nhận xóa cart</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <p className="mb-0">
                    Bạn có muốn <strong>xóa món ăn trong cart này</strong> không?
                </p>
                <Form.Group className="mt-3">
                    <Form.Label>Lý do xóa cart</Form.Label>
                    <Form.Select
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    >
                        {DELETE_REASONS.map(r => (
                            <option key={r.value} value={r.value}>
                                {r.label}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>

            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Đóng
                </Button>
                <Button variant="danger" onClick={handleDelete}>
                    Xóa
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default DeleteCartConfirmModal;
