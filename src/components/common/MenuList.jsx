import React from "react";
import { Row, Col } from "react-bootstrap";
import MenuCard from "./MenuCard";

const MenuList = ({ menuItems, cart, addToCart, removeFromCart }) => {
  return (
    <div style={{ padding: "20px" }}>
      {menuItems.length === 0 ? (
        <div 
          className="text-center py-5"
          style={{
            color: "#666",
            fontSize: "1.1rem"
          }}
        >
          <div style={{ fontSize: "4rem", opacity: 0.3, marginBottom: "20px" }}>
            🍽️
          </div>
          <p>Không tìm thấy món ăn phù hợp</p>
        </div>
      ) : (
        <Row className="g-4">
          {menuItems.map((item, index) => {
            const inCart = cart.find((c) => c.id === item.id);

            return (
              <Col xs={12} sm={6} lg={4} key={item.id || index}>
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
      )}
    </div>
  );
};

export default MenuList;