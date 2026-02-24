import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import "../../assets/css/Menu.css";

import MenuFilter from "./MenuFilter";
import MenuList from "./MenuList";
import MenuCart from "./MenuCart";
import MenuPagination from "./MenuPagination";
import CONFIG from "../../config";
import { getMenuItems, getCategories } from "./menuService";

import { payByVnpay } from "./../../service/paymentService";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartId, setCartId] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const [realTableId, setRealTableId] = useState(null);
  const [cartTotal, setCartTotal] = useState(0);
  const [cart, setCart] = useState([]);

  // Filters
  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState(null);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("id");
  const [order, setOrder] = useState("asc");

  // Pagination
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize] = useState(6);
  const [totalPage, setTotalPage] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const token = params.get("token");

  useEffect(() => {
    if (!token) {
      alert("Bạn chưa quét mã QR!");
      navigate("/scan");
      return;
    }

    fetch(`${CONFIG.API_BASE_URL}/public/tables/enter?token=${token}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("ENTER TABLE RESPONSE =", data);
        setRealTableId(data.tableId);
        setCartId(data.cartId);
        setCartTotal(data.totalPrice || 0);

        setCart(
          (data.items || []).map((item) => ({
            cartItemId: item.id,
            id: item.menuItemId,
            name: item.menuItemName,
            price: item.unitPrice,
            qty: item.quantity,
             subTotal: item.subTotal, // ✅ THÊM
          }))
        );
      })
      .catch((err) => {
        console.error("ENTER TABLE FAILED:", err);
        alert("Không thể mở bàn. Mã QR không hợp lệ.");
        navigate("/scan");
      });
  }, [token, navigate]);

  useEffect(() => {
    if (!realTableId) return;

    async function loadCart() {
      try {
        const res = await fetch(
          `${CONFIG.API_BASE_URL}/public/carts/${realTableId}/items`
        );
        const data = await res.json();

        setCart(
          data.map((item) => ({
            cartItemId: item.id,
            id: item.menuItemId,
            name: item.menuItemName,
            price: item.unitPrice,
            qty: item.quantity,
             subTotal: item.subTotal, // ✅ THÊM
          }))
        );

        const totalRes = await fetch(
          `${CONFIG.API_BASE_URL}/public/cart/${realTableId}`
        );
        const totalData = await totalRes.json();
        setCartTotal(totalData.totalPrice);
      } catch (err) {
        console.error("LOAD CART ERROR:", err);
      }
    }

    loadCart();

    const client = new Client({
      webSocketFactory: () => new SockJS(`${CONFIG.API_HOST}/ws`),
      reconnectDelay: 3000,
      onConnect: () => {
        client.subscribe(`/topic/cart/${realTableId}`, (message) => {
          const payload = JSON.parse(message.body);
          const cartData = payload.data ?? payload;

          setCart(
            (cartData.items || []).map((item) => ({
              cartItemId: item.id,
              id: item.menuItemId,
              name: item.menuItemName,
              price: item.unitPrice,
              qty: item.quantity,
                  subTotal: item.subTotal, // ✅ THÊM
            }))
          );

          setCartTotal(Number(cartData.totalPrice || 0));
        });
      },
    });

    client.activate();
    return () => client.deactivate();
  }, [realTableId]);

  useEffect(() => {
    getCategories().then((data) => setCategories(data.content || []));
  }, []);

  useEffect(() => {
    if (!realTableId) return;

    setLoading(true);
    getMenuItems({
      tableId: realTableId,
      pageNumber,
      pageSize,
      keyword,
      categoryId,
      minPrice,
      maxPrice,
      sortBy,
      order,
    }).then((data) => {
      setMenuItems(data.content || []);
      setTotalPage(data.totalPage || 0);
      setLoading(false);
    });
  }, [
    realTableId,
    pageNumber,
    keyword,
    categoryId,
    minPrice,
    maxPrice,
    sortBy,
    order,
  ]);

  const addToCart = async (item) => {
    await fetch(
      `${CONFIG.API_BASE_URL}/public/cart/${realTableId}?menuItemId=${item.id}&quantity=1`,
      { method: "POST" }
    );
  };

  const removeFromCart = async (item) => {
    await fetch(
      `${CONFIG.API_BASE_URL}/public/cart/cartItem/${item.cartItemId}/update`,
      { method: "PUT" }
    );

  };


  const clearCart = async () => {
    await fetch(`${CONFIG.API_BASE_URL}/public/carts/${realTableId}/items`, {
      method: "DELETE",
    });
    setCart([]);
  };

  const deleteCartItemBackend = async (cartItemId) => {
    await fetch(`${CONFIG.API_BASE_URL}/public/carts/items/${cartItemId}`, {
      method: "DELETE",
    });
    setCart((prev) => prev.filter((c) => c.cartItemId !== cartItemId));
  };

  const handlePayVnpay = async () => {
    try {
      if (!realTableId || !token) {
        alert("Thiếu thông tin bàn hoặc token");
        return;
      }

      const res = await payByVnpay(realTableId, token);
      window.location.href = res.payUrl;

    } catch (err) {
      console.error("PAY VNPAY ERROR:", err);
      alert("Không thể khởi tạo thanh toán VNPAY");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      paddingBottom: "40px"
    }}>
      <Container
        fluid
        className="menu-page"
        style={{
          backgroundColor: "#0a0a0a",
          padding: "24px"
        }}
      >

        {/* ===== TOP HEADER BAR ===== */}
        <div
          className="mb-4 p-4"
          style={{
            background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",

            borderRadius: "20px",
            border: "1px solid #333",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)"
          }}
        >
          <Row className="align-items-center">
            <Col md={8} className="d-flex align-items-center gap-4">
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.5rem",
                  boxShadow: "0 4px 16px rgba(251, 191, 36, 0.4)"
                }}
              >
                🍽️
              </div>
              <div>
                <h3 className="mb-1 fw-bold" style={{ color: "#fbbf24", fontSize: "1.8rem" }}>
                  Golden Spoon Restaurant
                </h3>
                <p className="mb-0" style={{ color: "#999", fontSize: "1rem" }}>
                  Ẩm thực Á – Âu cao cấp • Bàn số {realTableId || "---"}
                </p>
              </div>
            </Col>
            <Col md={4} className="text-end">
              <span
                className="badge px-4 py-2"
                style={{
                  backgroundColor: "#10b981",
                  fontSize: "1rem",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(16, 185, 129, 0.4)"
                }}
              >
                <span style={{ fontSize: "0.8rem" }}>●</span> Đang phục vụ
              </span>
            </Col>
          </Row>
        </div>

        {/* ===== MAIN LAYOUT ===== */}
        <Row className="gx-4">
          {/* LEFT SIDEBAR - CATEGORIES */}
          <Col xl={2} lg={3} md={3}>
            <div
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                borderRadius: "20px",
                border: "1px solid #333",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)"
              }}
            >
              <div
                className="p-3 text-center fw-bold"
                style={{
                  background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                  color: "#000",
                  fontSize: "1.1rem",
                  letterSpacing: "1px"
                }}
              >
                📋 DANH MỤC
              </div>

              <div className="p-3">
                {categories.map((cat) => (
                  <div
                    key={cat.categoryId}
                    onClick={() => {
                      setCategoryId(cat.categoryId);
                      setPageNumber(0);
                    }}
                    style={{
                      padding: "16px 18px",
                      margin: "6px 0",
                      cursor: "pointer",
                      borderRadius: "12px",
                      background: categoryId === cat.categoryId
                        ? "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)"
                        : "transparent",
                      color: categoryId === cat.categoryId ? "#000" : "#e5e5e5",
                      fontWeight: categoryId === cat.categoryId ? "700" : "500",
                      fontSize: "1rem",
                      transition: "all 0.3s ease",
                      border: categoryId === cat.categoryId ? "none" : "1px solid transparent",
                      boxShadow: categoryId === cat.categoryId
                        ? "0 4px 12px rgba(251, 191, 36, 0.3)"
                        : "none"
                    }}
                    onMouseEnter={(e) => {
                      if (categoryId !== cat.categoryId) {
                        e.currentTarget.style.background = "#2d2d2d";
                        e.currentTarget.style.borderColor = "#444";
                        e.currentTarget.style.transform = "translateX(4px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (categoryId !== cat.categoryId) {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.borderColor = "transparent";
                        e.currentTarget.style.transform = "translateX(0)";
                      }
                    }}
                  >
                    {cat.name}
                  </div>
                ))}
              </div>
            </div>
          </Col>

          {/* CENTER - MENU ITEMS */}
          <Col xl={7} lg={6} md={6}>
            {/* SEARCH BAR */}
            <div
              className="mb-3 p-3"
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                borderRadius: "16px",
                border: "1px solid #333",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)"
              }}
            >
              <MenuFilter
                keyword={keyword}
                setKeyword={setKeyword}
                setPageNumber={setPageNumber}
              />
            </div>

            {/* MENU GRID */}
            <div
              style={{
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                borderRadius: "20px",
                border: "1px solid #333",
                minHeight: "600px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)"
              }}
            >
              {loading ? (
                <div className="text-center py-5" style={{ paddingTop: "100px" }}>
                  <Spinner
                    animation="border"
                    style={{
                      color: "#fbbf24",
                      width: "4rem",
                      height: "4rem",
                      borderWidth: "4px"
                    }}
                  />
                  <p className="mt-4" style={{ color: "#888", fontSize: "1.1rem" }}>
                    Đang tải thực đơn...
                  </p>
                </div>
              ) : (
                <MenuList
                  menuItems={menuItems}
                  cart={cart}
                  addToCart={addToCart}
                  removeFromCart={removeFromCart}
                />
              )}
            </div>

            <div className="mt-3">
              <MenuPagination
                pageNumber={pageNumber}
                setPageNumber={setPageNumber}
                totalPage={totalPage}
              />
            </div>
          </Col>

          {/* RIGHT SIDEBAR - CART */}
          <Col xl={3} lg={3} md={3}>
            <div className="sticky-top" style={{ top: 20 }}>
              <MenuCart
                cart={cart}
                addToCart={addToCart}
                cartId={cartId}
                removeFromCart={removeFromCart}
                cartTotal={cartTotal}
                deleteItem={deleteCartItemBackend}
                setCart={setCart}
                setCartTotal={setCartTotal}
                onPayVnpay={handlePayVnpay}
                tableId={realTableId}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Menu;