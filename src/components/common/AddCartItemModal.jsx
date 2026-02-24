import React, { useEffect, useState } from "react";
import {
  Modal,
  Row,
  Col,
  Form,
  Button,
  ListGroup,
  Spinner,
  Card
} from "react-bootstrap";

import {
  getAllCartItem,
  getMenuItems,
  addToCartStaff,
  getCategories,
  decreaseCartItem,
  deleteCartItemStaff
} from "../../service/cartService";

import {
  connectCartRealtime,
  disconnectCartRealtime
} from "../../service/websocketService";

import "../../assets/css/OrderForCustomer.css";

const AddCartItemModal = ({ show, onHide, cart }) => {
  const [cartItems, setCartItems] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState(null);

  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);

  const [loadingMenu, setLoadingMenu] = useState(false);
  const [loadingCart, setLoadingCart] = useState(false);

  /* =========================
     LOAD DATA (REST – GIỮ NGUYÊN)
  ========================= */
  useEffect(() => {
    if (!show) return;
    loadCartItems();     // ✅ REST cũ
    loadCategories();    // ✅ REST cũ
  }, [show]);

  useEffect(() => {
    if (!show || !categoryId) return;
    loadMenu();
  }, [keyword, categoryId, page]);

  /* =========================
     REALTIME CART (THÊM – KHÔNG ĐỤNG CŨ)
  ========================= */
  useEffect(() => {
    if (!show || !cart?.tableId) return;

    connectCartRealtime(cart.tableId, (payload) => {
      // addToCart → CartDTO
      if (payload?.items) {
        setCartItems(payload.items);
        return;
      }

      // update / delete → { event, data }
      if (payload?.event === "CART_UPDATED" && payload.data) {
        setCartItems(payload.data.items || []);
      }
    });

    return () => disconnectCartRealtime();
  }, [show, cart?.tableId]);

  /* =========================
     API CALLS (REST – GIỮ NGUYÊN)
  ========================= */
  const loadCartItems = async () => {
    setLoadingCart(true);
    const res = await getAllCartItem(cart.cartId);
    setCartItems(res.data);
    setLoadingCart(false);
  };

  const loadCategories = async () => {
    const res = await getCategories({ pageNumber: 0, pageSize: 50 });
    const list = res.data.content || [];
    setCategories(list);

    if (list.length > 0) {
      setCategoryId(list[0].categoryId);
    }
  };

  const loadMenu = async () => {
    setLoadingMenu(true);
    try {
      const res = await getMenuItems({
        keyword: keyword || undefined,
        categoryId,
        pageNumber: page,
        pageSize: 6,
        sortBy: "name",
        order: "asc"
      });

      setMenuItems(res.data.content || []);
      setTotalPage(res.data.totalPage || 0);
    } catch {
      setMenuItems([]);
    }
    setLoadingMenu(false);
  };

  /* =========================
     STAFF ACTIONS (REST + REALTIME)
  ========================= */
  const handleAddItem = async (menuItemId) => {
    await addToCartStaff(cart.tableId, menuItemId); // ✅ REST
   
  };

  const handleDecreaseItem = async (cartItemId) => {
    await decreaseCartItem(cartItemId); // ✅ REST
  };

  const handleDeleteItem = async (cartItemId) => {
    await deleteCartItemStaff(cartItemId); // ✅ REST
  };

  /* =========================
     RESET PAGE
  ========================= */
  useEffect(() => {
    setPage(0);
  }, [keyword, categoryId]);

  /* =========================
     UI
  ========================= */
  return (
    <Modal show={show} onHide={onHide} size="xl" centered className="add-cart-modal">

      <Modal.Header closeButton>
        <Modal.Title>Thêm món – {cart.restaurantTable}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Row>
          {/* ===== CART ===== */}
          <Col md={4}>
            <h6 className="fw-bold mb-2">Món trong cart</h6>

            {loadingCart ? (
              <Spinner size="sm" />
            ) : (
              <ListGroup>
                {cartItems.length === 0 && (
                  <div className="text-muted small">Cart trống</div>
                )}

                {cartItems.map(item => (
                  <ListGroup.Item
                    key={item.id}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <div className="fw-semibold">{item.menuItemName}</div>
                      <small className="text-muted">
                        {item.subTotal?.toLocaleString()} ₫
                      </small>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() => handleDecreaseItem(item.id)}
                      >
                        –
                      </Button>

                      <span className="fw-bold">{item.quantity}</span>

                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        ✕
                      </Button>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </Col>

          {/* ===== MENU ===== */}
          <Col md={8}>
            <h6 className="fw-bold mb-2">Danh sách món</h6>

            <Row className="mb-3">
              <Col>
                <Form.Control
                  placeholder="Tìm món..."
                  value={keyword}
                  onChange={e => setKeyword(e.target.value)}
                />
              </Col>
              <Col>
                <Form.Select
                  value={categoryId ?? ""}
                  onChange={e => setCategoryId(Number(e.target.value))}
                >
                  {categories.map(c => (
                    <option key={c.categoryId} value={c.categoryId}>
                      {c.name}
                    </option>
                  ))}
                </Form.Select>
              </Col>
            </Row>

            <div className="menu-container">
              {loadingMenu ? (
                <Spinner />
              ) : (
                <Row>
                  {menuItems.map(item => (
                    <Col md={4} key={item.id} className="mb-3">
                      <Card className="menu-card shadow-sm">
                        <Card.Img
                          variant="top"
                          src={
                            item.images?.[0]?.imageUrl
                              ? `http://localhost:8080${item.images[0].imageUrl}`
                              : "/placeholder-food.png"
                          }
                          className="menu-img"
                        />

                        <Card.Body className="d-flex flex-column">
                          <Card.Title className="fs-6">
                            {item.name}
                          </Card.Title>

                          <div className="text-success fw-bold mb-2">
                            {item.price?.toLocaleString()} ₫
                          </div>

                          <Button
                            size="sm"
                            className="mt-auto"
                            onClick={() => handleAddItem(item.id)}
                          >
                            Thêm
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}

                  {menuItems.length === 0 && (
                    <div className="text-muted text-center mt-3">
                      Không tìm thấy món
                    </div>
                  )}
                </Row>
              )}
            </div>

            {totalPage > 1 && (
              <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
                <Button
                  size="sm"
                  variant="outline-secondary"
                  disabled={page === 0}
                  onClick={() => setPage(p => p - 1)}
                >
                  ← Trước
                </Button>

                <span>
                  Trang {page + 1} / {totalPage}
                </span>

                <Button
                  size="sm"
                  variant="outline-secondary"
                  disabled={page + 1 >= totalPage}
                  onClick={() => setPage(p => p + 1)}
                >
                  Sau →
                </Button>
              </div>
            )}
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
};

export default AddCartItemModal;
  