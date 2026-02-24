import React, { useEffect, useState } from "react";
import { Container, Row, Col, Image, Card, Button } from "react-bootstrap";
import axios from "axios";

const API = "http://localhost:8080/api/public";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);


  useEffect(() => {
    const loadData = async () => {
      try {
        // Load categories
        const cateRes = await axios.get(`${API}/categories`, {
          params: { pageNumber: 0, pageSize: 6, sortBy: "categoryId", order: "asc" }
        });
        setCategories(cateRes.data.content || []);

        // Load featured items (món nổi bật)
        const itemRes = await axios.get(`${API}/menuItems`, {
          params: { pageNumber: 0, pageSize: 6, sortBy: "id", order: "asc" }
        });
        setFeaturedItems(itemRes.data.content || []);

        setLoading(false);
      } catch (err) {
        console.error("Load data failed", err);
        setLoading(false);
      }
    };

    loadData();
  }, []);
  const openItemDetail = async (menuId) => {
    try {
      setDetailLoading(true);
      setShowDetail(true);

      const res = await axios.get(`${API}/menus/${menuId}`, {
        params: {
          order: "desc",
        },
      });

      setSelectedItem(res.data);
    } catch (err) {
      console.error("Load menu detail failed", err);
    } finally {
      setDetailLoading(false);
    }
  };


  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet" />

      <div className="premium-home">
        {/* Hero Section - Giới thiệu nhà hàng */}
        <section className="hero-section">
          <div className="hero-overlay"></div>
          <Container className="hero-content">
            <div className="text-center">
              <div className="hero-logo mb-4">
                <i className="fas fa-utensils"></i>
              </div>
              <h1 className="hero-title mb-3">Golden Spoon Restaurant</h1>
              <div className="hero-divider mb-4"></div>
              <p className="hero-subtitle mb-4">Ẩm thực Á - Âu đẳng cấp 5 sao</p>
              <p className="hero-description mb-5">
                Trải nghiệm hương vị tinh hoa với nguyên liệu tươi ngon mỗi ngày.<br />
                Không gian sang trọng, phục vụ tận tâm, tạo nên những khoảnh khắc đáng nhớ.
              </p>
              <div className="hero-buttons">
                <Button className="btn-primary-gold me-3">
                  <i className="fas fa-book-open me-2"></i>
                  Xem Thực Đơn
                </Button>
                <Button className="btn-outline-gold">
                  <i className="fas fa-phone-alt me-2"></i>
                  Đặt Bàn Ngay
                </Button>
              </div>
            </div>
          </Container>
          <div className="hero-scroll">
            <i className="fas fa-chevron-down"></i>
          </div>
        </section>



        {/* Featured Items Section - Món đặc trưng */}
        <section className="featured-section py-5">
          <Container>
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Món Đặc Trưng</h2>
              <div className="section-divider"></div>
              <p className="section-subtitle">Những món ăn được yêu thích nhất tại nhà hàng</p>
            </div>

            <Row className="g-4">
              {featuredItems.slice(0, 6).map((item, index) => (
                <Col key={item.id} md={6} lg={4}>
                  <Card
                    className="featured-card h-100"
                    onClick={() => openItemDetail(item.id)}
                    style={{ cursor: "pointer" }}
                  >
                    {index < 3 && (
                      <div className="featured-badge">
                        {index === 0 && <><i className="fas fa-crown me-1"></i>Best Seller</>}
                        {index === 1 && <><i className="fas fa-fire me-1"></i>Hot</>}
                        {index === 2 && <><i className="fas fa-star me-1"></i>Chef's Choice</>}
                      </div>
                    )}
                    <div className="featured-image-wrapper">
                      {item.images?.length > 0 ? (
                        <Image
                          src={`http://localhost:8080${item.images[0].imageUrl}`}
                          className="featured-image"
                        />
                      ) : (
                        <div className="featured-placeholder">
                          <i className="fas fa-concierge-bell"></i>
                        </div>
                      )}
                    </div>
                    <Card.Body className="featured-body">
                      <h5 className="featured-name">{item.name}</h5>
                      <p className="featured-description">
                        {item.description || "Món ăn được chế biến từ nguyên liệu tươi ngon, đậm đà hương vị"}
                      </p>

                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        {/* Ambiance Section - Không gian & trải nghiệm */}
        <section className="ambiance-section py-5">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={6}>
                <div className="ambiance-images">
                  <div className="ambiance-main">
                    <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800" alt="Restaurant" />
                  </div>
                  <div className="ambiance-small">
                    <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400" alt="Interior" />
                  </div>
                </div>
              </Col>
              <Col lg={6}>
                <div className="ambiance-content">
                  <h2 className="section-title mb-4">Không Gian & Trải Nghiệm</h2>
                  <div className="section-divider mb-4" style={{ margin: 0 }}></div>
                  <p className="ambiance-text mb-4">
                    Nhà hàng Golden Spoon mang đến không gian sang trọng, ấm cúng với thiết kế hiện đại
                    kết hợp phong cách cổ điển. Phù hợp cho mọi dịp từ bữa ăn gia đình, gặp gỡ bạn bè
                    đến tiệc tiếp khách và các sự kiện quan trọng.
                  </p>

                  <div className="ambiance-features">
                    <div className="feature-item">
                      <i className="fas fa-users"></i>
                      <div>
                        <h6>Phù Hợp Gia Đình & Nhóm Bạn</h6>
                        <p className="text-white">Không gian rộng rãi, phục vụ từ 2-50 người</p>
                      </div>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-door-closed"></i>
                      <div>
                        <h6 className="text-white">Phòng VIP Riêng Tư</h6>
                        <p className="text-white">Các phòng riêng sang trọng cho sự kiện đặc biệt</p>
                      </div>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-crown"></i>
                      <div>
                        <h6 className="text-white">Phong Cách Sang Trọng</h6>
                        <p className="text-white">Thiết kế tinh tế, tạo cảm giác đẳng cấp 5 sao</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Why Choose Us Section - Lý do chọn nhà hàng */}
        <section className="why-choose-section py-5">
          <Container>
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Vì Sao Chọn Chúng Tôi?</h2>
              <div className="section-divider"></div>
              <p className="section-subtitle">Những giá trị cốt lõi tạo nên sự khác biệt</p>
            </div>

            <Row className="g-4">
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-leaf"></i>
                  </div>
                  <h5>Nguyên Liệu Tươi Ngon</h5>
                  <p>Nhập khẩu và chọn lọc mỗi ngày, đảm bảo nguồn gốc rõ ràng</p>
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-fire"></i>
                  </div>
                  <h5>Chế Biến Tại Chỗ</h5>
                  <p>Món ăn được nấu ngay khi order, đảm bảo hương vị tươi ngon nhất</p>
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-bolt"></i>
                  </div>
                  <h5>Phục Vụ Nhanh Chóng</h5>
                  <p>Đội ngũ phục vụ chuyên nghiệp, chu đáo và nhanh nhẹn</p>
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-tag"></i>
                  </div>
                  <h5>Giá Cả Hợp Lý</h5>
                  <p>Chất lượng cao với mức giá phù hợp, nhiều ưu đãi hấp dẫn</p>
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-broom"></i>
                  </div>
                  <h5>Vệ Sinh An Toàn</h5>
                  <p>Đảm bảo tiêu chuẩn VSATTP 5 sao, không gian luôn sạch sẽ</p>
                </div>
              </Col>
              <Col md={6} lg={4}>
                <div className="why-card">
                  <div className="why-icon">
                    <i className="fas fa-award"></i>
                  </div>
                  <h5>Chất Lượng Đạt Chuẩn</h5>
                  <p>Được chứng nhận bởi Hiệp hội Ẩm thực Việt Nam</p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Service Methods Section - Phương thức phục vụ */}
        <section className="service-methods-section py-5">
          <Container>
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Phương Thức Phục Vụ</h2>
              <div className="section-divider"></div>
            </div>

            <Row className="g-4">
              <Col md={4}>
                <div className="service-method-card">
                  <div className="method-icon">
                    <i className="fas fa-store"></i>
                  </div>
                  <h5 className="text-white">Ăn Tại Quán</h5>
                  <p className="text-white">Trải nghiệm không gian sang trọng với dịch vụ 5 sao</p>
                  <ul className="method-list">
                    <li><i className="fas fa-check"></i> Đặt bàn trước qua hotline</li>
                    <li><i className="fas fa-check"></i> Order trực tiếp tại bàn</li>
                    <li><i className="fas fa-check"></i> Thanh toán linh hoạt</li>
                  </ul>
                </div>
              </Col>
              <Col md={4}>
                <div className="service-method-card">
                  <div className="method-icon">
                    <i className="fas fa-shopping-bag"></i>
                  </div>
                  <h5 className="text-white">Mang Về</h5>
                  <p className="text-white">Thưởng thức món ngon tại nhà với chất lượng đảm bảo</p>
                  <ul className="method-list">
                    <li><i className="fas fa-check"></i> Gọi điện đặt món trước</li>
                    <li><i className="fas fa-check"></i> Đóng gói cẩn thận, giữ nhiệt</li>
                    <li><i className="fas fa-check"></i> Nhận tại quầy hoặc giao tận nơi</li>
                  </ul>
                </div>
              </Col>
              <Col md={4}>
                <div className="service-method-card">
                  <div className="method-icon">
                    <i className="fas fa-glass-cheers"></i>
                  </div>
                  <h5 className="text-white">Tiệc Nhóm & Sự Kiện</h5>
                  <p className="text-white">Tổ chức tiệc riêng cho nhóm từ 10-50 người</p>
                  <ul className="method-list">
                    <li><i className="fas fa-check"></i> Menu tiệc đa dạng</li>
                    <li><i className="fas fa-check"></i> Không gian VIP riêng biệt</li>
                    <li><i className="fas fa-check"></i> Tư vấn menu theo yêu cầu</li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Payment Section - Phương thức thanh toán */}
        <section className="payment-section py-5">
          <Container>
            <div className="section-header text-center mb-5">
              <h2 className="section-title">Phương Thức Thanh Toán</h2>
              <div className="section-divider"></div>
              <p className="section-subtitle">Đa dạng và tiện lợi cho mọi khách hàng</p>
            </div>

            <Row className="g-4 justify-content-center">
              <Col md={6} lg={3}>
                <div className="payment-card">
                  <div className="payment-icon cash">
                    <i className="fas fa-money-bill-wave"></i>
                  </div>
                  <h6 className="text-white">Tiền Mặt</h6>
                  <p className="text-white">Thanh toán trực tiếp tại quầy</p>
                </div>
              </Col>
              <Col md={6} lg={3}>
                <div className="payment-card">
                  <div className="payment-icon bank">
                    <i className="fas fa-university"></i>
                  </div>
                  <h6 className="text-white">Chuyển Khoản</h6>
                  <p className="text-white">Ngân hàng & QR Code</p>
                </div>
              </Col>

              <Col md={6} lg={3}>
                <div className="payment-card">
                  <div className="payment-icon ewallet">
                    <i className="fas fa-mobile-alt"></i>
                  </div>
                  <h6 className="text-white">Ví Điện Tử</h6>
                  <p className="text-white">MoMo, ZaloPay, VNPAY</p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        {showDetail && (
          <div className="menu-detail-overlay" onClick={() => setShowDetail(false)}>
            <div className="menu-detail-card" onClick={(e) => e.stopPropagation()}>
              {detailLoading ? (
                <div className="text-center p-5 text-white">Đang tải...</div>
              ) : selectedItem && (
                <>
                  <div className="menu-detail-images">
                    {selectedItem.images?.map((img) => (
                      <img
                        key={img.id}
                        src={`http://localhost:8080${img.imageUrl}`}
                        alt={selectedItem.name}
                      />
                    ))}
                  </div>

                  <div className="menu-detail-body">
                    <h3>{selectedItem.name}</h3>
                    <p className="price">
                      {selectedItem.price.toLocaleString()} đ
                    </p>
                    <p className="desc">{selectedItem.description}</p>

                    <Button
                      className="btn-primary-gold"
                      onClick={() => setShowDetail(false)}
                    >
                      Đóng
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

      </div>


      <style>{`
      .menu-detail-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.menu-detail-card {
  background: #1a1a1a;
  width: 90%;
  max-width: 800px;
  border-radius: 20px;
  overflow: hidden;
  color: white;
}

.menu-detail-images {
  display: flex;
  gap: 10px;
  padding: 15px;
}

.menu-detail-images img {
  width: 100%;
  max-height: 250px;
  object-fit: cover;
  border-radius: 10px;
}

.menu-detail-body {
  padding: 20px;
}

.menu-detail-body h3 {
  color: #d4af37;
}

.menu-detail-body .price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #f4d03f;
}

.menu-detail-body .desc {
  color: rgba(255,255,255,0.7);
}

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .premium-home {
          font-family: 'Montserrat', sans-serif;
          background: #1a1a1a;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(135deg, #000 0%, #1a1a1a 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920') center/cover;
          opacity: 0.15;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%);
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-logo {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          box-shadow: 0 10px 40px rgba(212, 175, 55, 0.4);
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .hero-logo i {
          font-size: 3rem;
          color: #000;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: 4rem;
          font-weight: 700;
          color: #d4af37;
          letter-spacing: 3px;
          text-shadow: 0 4px 20px rgba(212, 175, 55, 0.3);
        }

        .hero-divider {
          width: 150px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          margin: 0 auto;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 600;
          letter-spacing: 2px;
        }

        .hero-description {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.7);
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary-gold {
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border: none;
          color: #000;
          padding: 15px 40px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 30px;
          transition: all 0.3s ease;
        }

        .btn-primary-gold:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
          background: linear-gradient(135deg, #f4d03f, #d4af37);
        }

        .btn-outline-gold {
          background: transparent;
          border: 2px solid #d4af37;
          color: #d4af37;
          padding: 15px 40px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 30px;
          transition: all 0.3s ease;
        }

        .btn-outline-gold:hover {
          background: #d4af37;
          color: #000;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
        }

        .hero-scroll {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          color: #d4af37;
          font-size: 2rem;
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }

        /* Common Sections */
        .categories-section,
        .featured-section,
        .ambiance-section,
        .why-choose-section,
        .service-methods-section,
        .payment-section {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        }

        .section-header {
          margin-bottom: 3rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: #d4af37;
          letter-spacing: 2px;
        }

        .section-divider {
          width: 100px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          margin: 1rem auto;
        }

        .section-subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.1rem;
        }

        .loader-icon {
          font-size: 3rem;
          color: #d4af37;
        }

        /* Category Cards */
        .category-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-10px);
          border-color: rgba(212, 175, 55, 0.5);
          box-shadow: 0 15px 40px rgba(212, 175, 55, 0.3);
        }

        .category-image-wrapper {
          position: relative;
          height: 250px;
          overflow: hidden;
        }

        .category-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .category-card:hover .category-image {
          transform: scale(1.1);
        }

        .category-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #2d2d2d, #1a1a1a);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-placeholder i {
          font-size: 4rem;
          color: rgba(212, 175, 55, 0.3);
        }

        .category-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 100%);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 1.5rem;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .category-card:hover .category-overlay {
          opacity: 1;
        }

        .btn-view-category {
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border: none;
          color: #000;
          padding: 10px 25px;
          font-weight: 600;
          border-radius: 25px;
        }

        .category-body {
          padding: 1.5rem;
        }

        .category-name {
          color: #d4af37;
          font-size: 1.4rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .category-description {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.95rem;
          margin: 0;
        }

    /* Featured Cards */
.featured-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transition: all 0.3s ease;
}

.featured-card:hover {
  transform: translateY(-8px);
  border-color: rgba(212, 175, 55, 0.5);
  box-shadow: 0 15px 40px rgba(212, 175, 55, 0.3);
}

.featured-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  color: #000;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  z-index: 2;
}

.featured-image-wrapper {
  height: 220px;
  overflow: hidden;
}

.featured-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-placeholder {
  height: 100%;
  background: linear-gradient(135deg, #2d2d2d, #1a1a1a);
  display: flex;
  align-items: center;
  justify-content: center;
}

.featured-placeholder i {
  font-size: 3rem;
  color: rgba(212, 175, 55, 0.3);
}

.featured-body {
  padding: 1.25rem;
}

.featured-name {
  color: #d4af37;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.featured-description {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.85rem;
  margin-bottom: 1rem;
}

.featured-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.featured-price {
  font-weight: 700;
  color: #f4d03f;
}

.btn-order {
  background: transparent;
  border: 2px solid #d4af37;
  color: #d4af37;
  border-radius: 50%;
  width: 42px;
  height: 42px;
}

.btn-order:hover {
  background: #d4af37;
  color: #000;
}

/* Ambiance */
.ambiance-images {
  position: relative;
}

.ambiance-main img {
  width: 100%;
  border-radius: 20px;
}

.ambiance-small img {
  position: absolute;
  bottom: -30px;
  right: -30px;
  width: 200px;
  border-radius: 15px;
  border: 3px solid #1a1a1a;
}

.ambiance-text {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
}

.ambiance-features .feature-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.2rem;
}

.ambiance-features i {
  font-size: 1.5rem;
  color: #d4af37;
}

/* Why Choose */
.why-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  height: 100%;
}

.why-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  color: #000;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.why-card h5 {
  color: #d4af37;
  margin-bottom: 0.5rem;
}

.why-card p {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
}

/* Service Methods */
.service-method-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 20px;
  padding: 2rem;
  height: 100%;
}

.method-icon {
  font-size: 2rem;
  color: #d4af37;
  margin-bottom: 1rem;
}

.method-list {
  list-style: none;
  padding: 0;
  color: rgba(255, 255, 255, 0.7);
}

.method-list li {
  margin-bottom: 0.4rem;
}

.method-list i {
  color: #d4af37;
  margin-right: 0.4rem;
}

/* Payment */
.payment-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 20px;
  padding: 1.5rem;
  text-align: center;
}

.payment-icon {
  font-size: 2rem;
  color: #d4af37;
  margin-bottom: 0.5rem;
}

/* CTA */
.cta-section {
  background: linear-gradient(135deg, #000, #1a1a1a);
}

.cta-title {
  color: #d4af37;
  font-family: 'Playfair Display', serif;
}

.cta-text {
  color: rgba(255, 255, 255, 0.7);
}

.btn-cta-primary {
  background: linear-gradient(135deg, #d4af37, #f4d03f);
  border: none;
  color: #000;
  padding: 12px 30px;
  border-radius: 30px;
}

.btn-cta-secondary {
  border: 2px solid #d4af37;
  color: #d4af37;
  padding: 12px 30px;
  border-radius: 30px;
  background: transparent;
}
  `}
      </style>
    </>
  );
};

export default Home;