import React from "react";
import { Row, Col } from "react-bootstrap";

const MenuFilter = ({
  keyword,
  setKeyword,
  categoryId,
  setCategoryId,
  categories,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  order,
  setOrder,
  setPageNumber
}) => {
  return (
    <Row className="align-items-center">
      <Col md={3} className="mb-2">
        <input
          type="text"
          placeholder="Tìm món ăn..."
          className="form-control"
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value);
            setPageNumber(0);
          }}
        />
      </Col>

      <Col md={2} className="mb-2">
        <select
          className="form-select"
          value={categoryId || ""}
          onChange={(e) => {
            setCategoryId(e.target.value || null);
            setPageNumber(0);
          }}
        >
          <option value="">Tất cả danh mục</option>

          {categories.map((cat) => (
            <option key={cat.categoryId} value={cat.categoryId}>
              {cat.name}
            </option>
          ))}
        </select>
      </Col>

      <Col md={2} className="mb-2">
        <input
          type="number"
          placeholder="Giá từ"
          className="form-control"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
      </Col>

      <Col md={2} className="mb-2">
        <input
          type="number"
          placeholder="Đến giá"
          className="form-control"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </Col>

      <Col md={3} className="mb-2 d-flex gap-2">
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="id">Theo ID</option>
          <option value="name">Tên</option>
          <option value="price">Giá</option>
        </select>

        <select
          className="form-select"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="asc">Tăng dần</option>
          <option value="desc">Giảm dần</option>
        </select>
      </Col>
    </Row>
  );
};

export default MenuFilter;
