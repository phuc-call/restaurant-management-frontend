import React from "react";
import { Row, Col } from "react-bootstrap";
import MenuCard from "./MenuCard";

const MenuList = ({ menuItems, cart, addToCart, removeFromCart }) => {
  return (
    <Row>
      {menuItems.map((item, index) => {
        const inCart = cart.find((c) => c.id === item.id);

        return (
          <Col md={6} lg={4} key={index} className="mb-4">
            <MenuCard
              item={item}
              inCart={inCart}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          </Col>
        );
      })}
    </Row>
  );
};

export default MenuList;
