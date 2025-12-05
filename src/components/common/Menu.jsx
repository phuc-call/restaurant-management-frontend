import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import "../../assets/css/Menu.css";

import MenuFilter from "./MenuFilter";
import MenuList from "./MenuList";
import MenuCart from "./MenuCart";
import MenuPagination from "./MenuPagination";

import { getMenuItems, getCategories, getCategoryName } from "./menuService";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState("");

  const [loading, setLoading] = useState(true);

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

  // Cart
  const [cart, setCart] = useState([]);

  // CART FUNCTIONS
  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((c) => c.id === item.id);
      if (exist)
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        );
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((c) => c.id === item.id);
      if (exist.qty === 1) return prev.filter((c) => c.id !== item.id);
      return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty - 1 } : c));
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  // Load categories
  useEffect(() => {
    getCategories().then((data) => setCategories(data.content || []));
  }, []);

  // Load menu
  const loadMenu = () => {
    setLoading(true);
    getMenuItems({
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
  };

  // Fetch category name
  useEffect(() => {
    if (!categoryId) return setSelectedCategoryName("");
    getCategoryName(categoryId).then((data) =>
      setSelectedCategoryName(data.name)
    );
  }, [categoryId]);

  // Load on change
  useEffect(() => {
    const delay = setTimeout(() => loadMenu(), 500);
    return () => clearTimeout(delay);
  }, [keyword]);

  useEffect(() => {
    loadMenu();
  }, [pageNumber, categoryId, minPrice, maxPrice, sortBy, order]);

  return (
    <>
      <section className="menu-banner">
        <div className="menu-banner-overlay"></div>
        <h1 className="menu-title">Our Signature Menu</h1>
      </section>

      <Container className="filter-bar mt-4 mb-3">
        <MenuFilter
          keyword={keyword}
          setKeyword={setKeyword}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          categories={categories}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          sortBy={sortBy}
          setSortBy={setSortBy}
          order={order}
          setOrder={setOrder}
          setPageNumber={setPageNumber}
        />
      </Container>

      <Container fluid>
        <Row>
          <Col md={cart.length > 0 ? 8 : 12}>
            <Container className="menu-section">
              {loading ? (
                <div className="loading-box">
                  <Spinner animation="border" variant="warning" />
                </div>
              ) : (
                <>
                  <MenuList
                    menuItems={menuItems}
                    cart={cart}
                    addToCart={addToCart}
                    removeFromCart={removeFromCart}
                  />

                  <div className="pagination-container">
                    <MenuPagination
                      pageNumber={pageNumber}
                      setPageNumber={setPageNumber}
                      totalPage={totalPage}
                    />
                  </div>
                </>
              )}
            </Container>
          </Col>

          {cart.length > 0 && (
            <Col md={4} className="cart-wrapper">
              <MenuCart
                cart={cart}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                cartTotal={cartTotal}
              />
            </Col>
          )}
        </Row>
      </Container>
    </>
  );
};

export default Menu;