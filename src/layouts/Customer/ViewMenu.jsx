import React, { useEffect, useState } from "react";
import { Container, Row, Col, Image, Card, Badge, Button } from "react-bootstrap";
import axios from "axios";

const API = "http://localhost:8080/api/public";

const Home = () => {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const cateRes = await axios.get(`${API}/categories`, {
          params: {
            pageNumber: 0,
            pageSize: 3,
            sortBy: "categoryId",
            order: "desc",
          },
        });

        const categories = cateRes.data.content || [];
        const result = [];

        for (const cate of categories) {
          let items = [];
          try {
            const menuRes = await axios.get(`${API}/menuItems`, {
              params: {
                categoryId: cate.categoryId,
                pageNumber: 0,
                pageSize: 6,
                sortBy: "id",
                order: "asc",
              },
            });
            items = menuRes.data.content || [];
          } catch {
            items = [];
          }

          result.push({ category: cate, items });
        }

        setBlocks(result);
        setLoading(false);
      } catch (err) {
        console.error("Load menu failed", err);
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet" />

      <div className="premium-menu-container">
        {/* Hero Header */}
        <div className="menu-hero">
          <Container>
            <div className="text-center">
              <div className="hero-icon mb-4">
                <i className="fas fa-utensils"></i>
              </div>
              <h1 className="hero-title">Thực Đơn Đặc Biệt</h1>
              <div className="hero-divider"></div>
              <p className="hero-subtitle">Khám phá hương vị ẩm thực đẳng cấp 5 sao</p>
            </div>
          </Container>
        </div>

        {/* Menu Content */}
        <Container fluid className="menu-content py-5">
          {loading ? (
            <div className="text-center py-5">
              <i className="fas fa-spinner fa-spin" style={{fontSize: '3rem', color: '#d4af37'}}></i>
              <p className="mt-3 text-white-50">Đang tải thực đơn...</p>
            </div>
          ) : (
            <>
              {blocks.map((block, index) => (
                <section key={block.category.categoryId} className="category-section mb-5">
                  <Container>
                    {/* Category Header */}
                    <div className="category-header mb-4">
                      <div className="d-flex align-items-center justify-content-center">
                        <div className="category-line"></div>
                        <h2 className="category-title mx-4">
                          {block.category.name}
                        </h2>
                        <div className="category-line"></div>
                      </div>
                      {block.category.description && (
                        <p className="category-desc text-center mt-3">
                          {block.category.description}
                        </p>
                      )}
                    </div>

                    <Row className="g-4 align-items-stretch">
                      {/* Category Poster - Left Side */}
                      <Col lg={4} className="mb-4 mb-lg-0">
                        <div className="category-poster-card h-100">
                          {block.category.images?.length > 0 && (
                            <div className="poster-image-wrapper">
                              <Image
                                src={`http://localhost:8080${block.category.images[0].imageUrl}`}
                                className="poster-image"
                              />
                              <div className="poster-overlay">
                                <div className="poster-badge">
                                  <i className="fas fa-star me-2"></i>
                                  Đặc Sản
                                </div>
                              </div>
                            </div>
                          )}
                          <div className="poster-info">
                            <h3 className="poster-category-name">
                              {block.category.name}
                            </h3>
                            <p className="poster-category-desc">
                              {block.category.description || "Những món ăn tuyệt vời đang chờ đợi bạn"}
                            </p>
                            <div className="poster-stats">
                              <div className="stat-item">
                                <i className="fas fa-concierge-bell"></i>
                                <span>{block.items.length} món</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Col>

                      {/* Menu Items Grid - Right Side */}
                      <Col lg={8}>
                        <Row className="g-3">
                          {block.items.length > 0 ? (
                            block.items.map((item, itemIndex) => (
                              <Col key={item.id} sm={6} md={4}>
                                <Card className="menu-item-card h-100">
                                  {itemIndex < 2 && (
                                    <div className="item-badge">
                                      {itemIndex === 0 ? (
                                        <>
                                          <i className="fas fa-crown me-1"></i>
                                          Best Seller
                                        </>
                                      ) : (
                                        <>
                                          <i className="fas fa-fire me-1"></i>
                                          Hot
                                        </>
                                      )}
                                    </div>
                                  )}
                                  
                                  <div className="item-image-wrapper">
                                    {item.images?.length > 0 ? (
                                      <Image
                                        src={`http://localhost:8080${item.images[0].imageUrl}`}
                                        className="item-image"
                                      />
                                    ) : (
                                      <div className="item-image-placeholder">
                                        <i className="fas fa-utensils"></i>
                                      </div>
                                    )}
                                  </div>

                                  <Card.Body className="item-body">
                                    <h5 className="item-name">{item.name}</h5>
                                    {item.description && (
                                      <p className="item-description">{item.description}</p>
                                    )}
                                    <div className="item-footer">
                                      <div className="item-price">
                                        {item.price.toLocaleString()} đ
                                      </div>
                                      <Button className="btn-add-cart">
                                        <i className="fas fa-plus"></i>
                                      </Button>
                                    </div>
                                  </Card.Body>
                                </Card>
                              </Col>
                            ))
                          ) : (
                            <Col xs={12}>
                              <div className="empty-menu">
                                <i className="fas fa-inbox"></i>
                                <p>Chưa có món trong danh mục này</p>
                              </div>
                            </Col>
                          )}
                        </Row>
                      </Col>
                    </Row>
                  </Container>
                </section>
              ))}
            </>
          )}
        </Container>

        
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .premium-menu-container {
          font-family: 'Montserrat', sans-serif;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          min-height: 100vh;
        }

        /* Hero Section */
        .menu-hero {
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          padding: 4rem 0 3rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.2);
        }

        .hero-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
        }

        .hero-icon i {
          font-size: 2.5rem;
          color: #000;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .hero-divider {
          width: 100px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          margin: 1rem auto;
        }

        .hero-subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.2rem;
          font-style: italic;
        }

        /* Menu Content */
        .menu-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        .category-section {
          margin-bottom: 5rem;
        }

        /* Category Header */
        .category-header {
          margin-bottom: 2.5rem;
        }

        .category-line {
          flex: 1;
          height: 2px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          max-width: 200px;
        }

        .category-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 700;
          color: #d4af37;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 2px;
          white-space: nowrap;
        }

        .category-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Category Poster Card */
        .category-poster-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .category-poster-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.5);
          box-shadow: 0 15px 40px rgba(212, 175, 55, 0.2);
        }

        .poster-image-wrapper {
          position: relative;
          height: 300px;
          overflow: hidden;
        }

        .poster-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .category-poster-card:hover .poster-image {
          transform: scale(1.1);
        }

        .poster-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%);
          display: flex;
          align-items: flex-end;
          padding: 1.5rem;
        }

        .poster-badge {
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          color: #000;
          padding: 8px 20px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .poster-info {
          padding: 1.5rem;
        }

        .poster-category-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 0.8rem;
        }

        .poster-category-desc {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .poster-stats {
          display: flex;
          gap: 1.5rem;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #d4af37;
          font-weight: 600;
        }

        .stat-item i {
          font-size: 1.2rem;
        }

        /* Menu Item Card */
        .menu-item-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 18px;
          overflow: hidden;
          transition: all 0.3s ease;
          position: relative;
        }

        .menu-item-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.5);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.2);
        }

        .item-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: linear-gradient(135deg, #ff4444, #cc0000);
          color: #fff;
          padding: 5px 12px;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
          z-index: 10;
          box-shadow: 0 4px 15px rgba(255, 68, 68, 0.3);
        }

        .item-badge:nth-child(1) {
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          color: #000;
        }

        .item-image-wrapper {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.3);
        }

        .item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .menu-item-card:hover .item-image {
          transform: scale(1.1);
        }

        .item-image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #2d2d2d, #1a1a1a);
        }

        .item-image-placeholder i {
          font-size: 3rem;
          color: rgba(212, 175, 55, 0.3);
        }

        .item-body {
          padding: 1.3rem;
        }

        .item-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: #d4af37;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .item-description {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          line-height: 1.5;
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .item-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }

        .item-price {
          font-size: 1.3rem;
          font-weight: 700;
          color: #d4af37;
        }

        .btn-add-cart {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border: none;
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          transition: all 0.3s ease;
        }

        .btn-add-cart:hover {
          transform: rotate(90deg) scale(1.1);
          background: linear-gradient(135deg, #f4d03f, #d4af37);
          box-shadow: 0 5px 20px rgba(212, 175, 55, 0.4);
        }

        .btn-add-cart i {
          font-size: 1rem;
        }

        /* Empty Menu */
        .empty-menu {
          text-align: center;
          padding: 4rem 2rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 15px;
          border: 1px dashed rgba(212, 175, 55, 0.3);
        }

        .empty-menu i {
          font-size: 3rem;
          color: rgba(212, 175, 55, 0.3);
          margin-bottom: 1rem;
        }

        .empty-menu p {
          color: rgba(255, 255, 255, 0.5);
          font-size: 1rem;
          margin: 0;
        }

        /* Footer */
        .menu-footer {
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          border-top: 1px solid rgba(212, 175, 55, 0.2);
          padding: 2rem 0;
        }

        .footer-title {
          font-family: 'Playfair Display', serif;
          color: #d4af37;
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .footer-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
        }

        .footer-text strong {
          color: #d4af37;
        }

        .btn-view-cart {
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border: none;
          color: #000;
          padding: 12px 30px;
          border-radius: 25px;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .btn-view-cart:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(212, 175, 55, 0.4);
          background: linear-gradient(135deg, #f4d03f, #d4af37);
        }

        /* Responsive */
        @media (max-width: 991px) {
          .hero-title {
            font-size: 2.2rem;
          }

          .category-title {
            font-size: 1.8rem;
          }

          .category-line {
            max-width: 100px;
          }
        }

        @media (max-width: 767px) {
          .menu-hero {
            padding: 3rem 0 2rem;
          }

          .hero-title {
            font-size: 1.8rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .category-title {
            font-size: 1.5rem;
          }

          .category-line {
            max-width: 50px;
          }

          .poster-image-wrapper {
            height: 250px;
          }

          .item-image-wrapper {
            height: 180px;
          }

          .footer-title {
            font-size: 1.1rem;
          }

          .btn-view-cart {
            width: 100%;
            margin-top: 1rem;
          }
        }

        /* Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #1a1a1a;
        }

        ::-webkit-scrollbar-thumb {
          background: #d4af37;
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #f4d03f;
        }
      `}</style>
    </>
  );
};

export default Home;