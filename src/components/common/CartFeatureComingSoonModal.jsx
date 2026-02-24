import React from "react";
import { Modal, Button } from "react-bootstrap";

const CartFeatureComingSoonModal = ({ show, onHide, featureName }) => {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Tính năng đang phát triển</Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center">
        <div style={{ fontSize: "2.5rem" }}>🚧</div>
        <p className="mt-3 mb-1 fw-semibold">
          {featureName || "Chức năng này"}
        </p>
        <small className="text-muted">
          Hiện đang được phát triển, vui lòng quay lại sau.
        </small>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Đóng
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CartFeatureComingSoonModal;
