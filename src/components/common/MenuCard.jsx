import React, { useState } from "react";
import { Button } from "react-bootstrap";
import defaultFood from "../../assets/images/default.png";
import CONFIG from "../../config";

const MenuCard = ({ item, inCart, addToCart }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const imageUrl = item.images?.[0]?.imageUrl
    ? `${CONFIG.API_IMAGE_URL}${item.images[0].imageUrl}`
    : defaultFood;

  return (
    <div 
      className="menu-item"
      style={{
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
        borderRadius: "16px",
        border: isHovered ? "2px solid #fbbf24" : "2px solid #333",
        overflow: "hidden",
        transition: "all 0.3s ease",
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: isHovered 
          ? "0 8px 32px rgba(251, 191, 36, 0.3)" 
          : "0 2px 8px rgba(0, 0, 0, 0.3)",
        height: "100%",
        display: "flex",
        flexDirection: "column"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* IMAGE SECTION */}
      <div
        style={{
          width: "100%",
          height: "200px",
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#0a0a0a"
        }}
      >
        <img
          src={imageUrl}
          alt={item.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
            transform: isHovered ? "scale(1.05)" : "scale(1)"
          }}
        />
        
        {/* BADGE IN CART */}
        {inCart && (
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              backgroundColor: "#10b981",
              color: "#000",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "0.75rem",
              fontWeight: "600",
              boxShadow: "0 2px 8px rgba(16, 185, 129, 0.4)"
            }}
          >
            ✓ Đã thêm
          </div>
        )}

        {/* PRICE OVERLAY */}
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            right: "0",
            background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
            padding: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <span 
            className="fw-bold"
            style={{
              color: "#fbbf24",
              fontSize: "1.3rem",
              textShadow: "0 2px 4px rgba(0,0,0,0.5)"
            }}
          >
            {item.price.toLocaleString()} đ
          </span>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div 
        style={{
          padding: "20px",
          flex: 1,
          display: "flex",
          flexDirection: "column"
        }}
      >
        <h5 
          className="fw-bold mb-2"
          style={{
            color: "#fff",
            fontSize: "1.1rem",
            lineHeight: "1.4",
            minHeight: "2.8em",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical"
          }}
        >
          {item.name}
        </h5>
        
        <p 
          className="mb-3"
          style={{
            color: "#999",
            fontSize: "0.9rem",
            lineHeight: "1.5",
            minHeight: "3em",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            flex: 1
          }}
        >
          {item.description || "Món ăn đặc sản của nhà hàng"}
        </p>

        {/* ADD TO CART BUTTON */}
        <button
          onClick={() => addToCart(item)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
            color: "#000",
            fontSize: "1rem",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.2s",
            boxShadow: "0 4px 12px rgba(251, 191, 36, 0.3)",
            textTransform: "uppercase",
            letterSpacing: "0.5px"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(251, 191, 36, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(251, 191, 36, 0.3)";
          }}
        >
          + Thêm vào giỏ
        </button>
      </div>
    </div>
  );
};

export default MenuCard;