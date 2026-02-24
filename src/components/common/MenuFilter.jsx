import React from "react";
import { Row, Col } from "react-bootstrap";

const MenuFilter = ({
  keyword,
  setKeyword,
  setPageNumber,

}) => {
  return (
     <input
    className="form-control"
    placeholder="Tìm món ăn"
    value={keyword}
    onChange={(e) => {
      setKeyword(e.target.value);
      setPageNumber(0);
    }}
  />
  );
};

export default MenuFilter;