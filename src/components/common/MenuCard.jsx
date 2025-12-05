import React from "react";
import { Button } from "react-bootstrap";
import defaultFood from "../../assets/images/default.png";
import CONFIG from "../../config";

const MenuCard = ({ item, inCart, addToCart, removeFromCart }) => {
  const imageUrl = item.images?.[0]?.imageUrl
    ? `${CONFIG.API_IMAGE_URL}${item.images[0].imageUrl}`
    : defaultFood;

  return (
    <div className="menu-card">
      <div className="menu-img-box">
        <img src={imageUrl} alt={item.name} />
      </div>

      <div className="menu-info">
        <h3 className="menu-name">{item.name}</h3>
        <p className="menu-desc">{item.description}</p>

        <div className="menu-bottom">
          <span className="menu-price">{item.price.toLocaleString()}đ</span>

          <div className="qty-box">
            {inCart ? (
              <>
                <button
                  className="qty-btn"
                  onClick={() => removeFromCart(item)}
                >
                  –
                </button>
                <span className="qty-number">{inCart.qty}</span>
                <button className="qty-btn" onClick={() => addToCart(item)}>
                  +
                </button>
              </>
            ) : (
              <Button className="btn-add" onClick={() => addToCart(item)}>
                +
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
