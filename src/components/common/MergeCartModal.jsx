import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Card, Badge, Row, Col } from "react-bootstrap";
import { payMergedCarts } from "../../service/OrderService";
import { printOrderBill } from "../../service/OrderService";

const MergeCartModal = ({
  show,
  onHide,
  carts = [],
  masterCart,
  onError,
   onMergedSuccess,
}) => {
  const [selectedCartIds, setSelectedCartIds] = useState([]);
  const [cashReceived, setCashReceived] = useState("");
  const [mergedTotal, setMergedTotal] = useState(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
 



  /* ===== INIT ===== */
  useEffect(() => {
    if (masterCart) {
      setSelectedCartIds([masterCart.cartId]);
      setMergedTotal(null);
      setCashReceived("");
     
    }
  }, [masterCart]);

  /* ===== PREVIEW TOTAL FROM BACKEND ===== */
  useEffect(() => {
    if (!masterCart || selectedCartIds.length < 2) {
      setMergedTotal(null);
      return;
    }

    const fetchPreview = async () => {
      try {
        setLoadingPreview(true);
        const res = await payMergedCarts({
          masterCartId: masterCart.cartId,
          cartIds: selectedCartIds,
          cashReceived: 0, // PREVIEW MODE
        });

        setMergedTotal(res.data.totalAmount);
      } catch (err) {
        setMergedTotal(null);
      } finally {
        setLoadingPreview(false);
      }
    };

    fetchPreview();
  }, [selectedCartIds, masterCart]);

  /* ===== TOGGLE CART ===== */
  const toggleCart = (cartId) => {
    setSelectedCartIds((prev) =>
      prev.includes(cartId)
        ? prev.filter((id) => id !== cartId)
        : [...prev, cartId]
    );
  };


  const handleMerge = async () => {
  try {
    const res = await payMergedCarts({
      masterCartId: masterCart.cartId,
      cartIds: selectedCartIds,
      cashReceived: Number(cashReceived),
    });

    onMergedSuccess(res.data); // 🔥 đẩy invoice lên cha
    onHide();                 // đóng modal gộp
  } catch (err) {
    onError?.(err.response?.data?.message || "Thanh toán gộp thất bại");
  }
};


  return (

    <Modal show={show} onHide={onHide} centered size="lg" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Gộp bàn thanh toán</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <strong>Chọn các bàn</strong>

        {/* ===== GRID CARTS ===== */}
        <Row className="mt-3 g-3">
          {carts.map((c) => {
            const checked = selectedCartIds.includes(c.cartId);
            const isMaster = c.cartId === masterCart?.cartId;

            return (
              <Col md={3} key={c.cartId}>
                <Card
                  className={`h-100 shadow-sm ${checked ? "border-primary" : ""
                    }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => !isMaster && toggleCart(c.cartId)}
                >
                  <Card.Body className="p-2 d-flex flex-column justify-content-between">
                    <div>
                      <div className="fw-bold">
                        {c.restaurantTable}
                        {isMaster && (
                          <Badge bg="primary" className="ms-2">
                            Bàn chính
                          </Badge>
                        )}
                      </div>
                      <div className="text-muted small">Tổng tiền</div>
                    </div>

                    <div className="text-end mt-2">
                      <div className="fw-bold text-success">
                        {c.totalPrice?.toLocaleString()} ₫
                      </div>
                      <Form.Check
                        type="checkbox"
                        checked={checked}
                        readOnly
                      />
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>

        {/* ===== MERGED TOTAL ===== */}
        {mergedTotal !== null && (
          <Card className="mt-3 border-success">
            <Card.Body className="d-flex justify-content-between">
              <strong>Tổng tiền gộp</strong>
              <span className="fw-bold text-success fs-5">
                {mergedTotal.toLocaleString()} ₫
              </span>
            </Card.Body>
          </Card>
        )}

        {/* ===== CASH ===== */}
        <Form.Group className="mt-3">
          <Form.Label>Tiền khách đưa</Form.Label>
          <Form.Control
            type="number"
            min={0}
            disabled={mergedTotal === null}
            value={cashReceived}
            onChange={(e) => setCashReceived(e.target.value)}
          />
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Hủy
        </Button>
        <Button
          variant="primary"
          disabled={!mergedTotal || !cashReceived}
          onClick={handleMerge}
        >
          Gộp & Thanh toán
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default MergeCartModal;
