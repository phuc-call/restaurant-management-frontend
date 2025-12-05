import React from "react";
import { Button } from "react-bootstrap";

const MenuCart = ({ cart, addToCart, removeFromCart, cartTotal }) => {
  return (
    <div className="cart-box">
      <h3 className="cart-title">Your Order</h3>

      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-col name">
              <span className="cart-item-name">{item.name}</span>
            </div>

            <div className="cart-col qty">
              <button className="qty-btn" onClick={() => removeFromCart(item)}>
                –
              </button>
              <span className="qty-number">{item.qty}</span>
              <button className="qty-btn" onClick={() => addToCart(item)}>
                +
              </button>
            </div>

            <div className="cart-col price">
              {(item.qty * item.price).toLocaleString()}đ
            </div>
          </div>
        ))}
      </div>

      <hr />

      <h4 className="cart-total">Total: {cartTotal.toLocaleString()}đ</h4>

      <Button className="btn-gold w-100 mt-3">Đặt món</Button>
    </div>
  );
};

export default MenuCart;
