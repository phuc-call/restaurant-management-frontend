import React from "react";
import { Pagination } from "react-bootstrap";

const MenuPagination = ({ pageNumber, setPageNumber, totalPage }) => {
  return (
    <Pagination>
      <Pagination.Prev
        disabled={pageNumber === 0}
        onClick={() => setPageNumber(pageNumber - 1)}
      />

      {[...Array(totalPage)].map((_, i) => (
        <Pagination.Item
          key={i}
          active={i === pageNumber}
          onClick={() => setPageNumber(i)}
        >
          {i + 1}
        </Pagination.Item>
      ))}

      <Pagination.Next
        disabled={pageNumber === totalPage - 1}
        onClick={() => setPageNumber(pageNumber + 1)}
      />
    </Pagination>
  );
};

export default MenuPagination;
