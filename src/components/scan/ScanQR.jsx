import React, { useState, useEffect, useRef } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCategories } from "../../service/categoryService";
const ScanQR = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(true);
  const [status, setStatus] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const scanHoldRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories({
          pageNumber: 0,
          pageSize: 6, // hiển thị 6 category
        });

        setCategories(res.content || []);
      } catch (error) {
        console.error("Lỗi tải category:", error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);


  const handleScan = async (results) => {
    // ❌ Không có QR trong khung
    if (!results || results.length === 0) {
      setShowHint(false);
      if (scanHoldRef.current) {
        clearTimeout(scanHoldRef.current);
        scanHoldRef.current = null;
      }
      return;
    }

    // ✅ Có QR trong khung → chờ người dùng GIỮ YÊN
    if (!scanHoldRef.current) {
      scanHoldRef.current = setTimeout(() => {
        setShowHint(true); // 👈 lúc này mới hiện "Đang quét..."
      }, 500); // giữ QR ~0.5s
    }

    const raw = results[0].rawValue;
    if (!raw) return;

    try {
      const url = new URL(raw);
      const token = url.searchParams.get("token");

      if (!token) return;

      setScanning(false);
      setShowHint(false);
      clearTimeout(scanHoldRef.current);

      setStatus({ type: "info", message: "Đang xác thực..." });

      await axios.get(
        `http://localhost:8080/api/public/tables/enter?token=${token}`
      );

      setStatus({ type: "success", message: "Xác thực thành công!" });

      setTimeout(() => {
        navigate(`/menu?token=${token}`);
      }, 1000);

    } catch (err) {
      console.error(err);
      setStatus({
        type: "danger",
        message: "Không thể mở bàn. Vui lòng thử lại."
      });

      setTimeout(() => {
        setStatus(null);
        setScanning(true);
        setShowHint(false);
      }, 3000);
    }
  };


  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet" />

      <div className="premium-container">
        <div className="container-fluid">
          <div className="row g-0 min-vh-100">

            {/* Left Side - QR Scanner (Smaller) */}
            <div className="col-12 col-lg-5 col-xl-4 scanner-section d-flex align-items-center justify-content-center p-4">
              <div className="scanner-wrapper w-100">
                <div className="text-center mb-4">
                  <div className="restaurant-logo mb-3">
                    <i className="fas fa-utensils"></i>
                  </div>
                  <h2 className="welcome-title">Chào Mừng Quý Khách</h2>
                  <p className="welcome-subtitle">Quét mã QR để bắt đầu đặt món</p>
                </div>

                {/* Scanner Card */}
                <div className="scanner-card">
                  <div className="scanner-box">
                    {scanning ? (
                      <div className="scanner-active">
                        <Scanner
                          onScan={handleScan}
                          onError={(e) => console.error("SCAN ERROR:", e)}
                          styles={{
                            container: {
                              width: "100%",
                              height: "100%",
                              borderRadius: "20px"
                            }
                          }}
                        />
                        <div className="scanner-overlay">
                          <div className="scan-frame">
                            <div className="corner corner-tl"></div>
                            <div className="corner corner-tr"></div>
                            <div className="corner corner-bl"></div>
                            <div className="corner corner-br"></div>
                            <div className="scan-line"></div>
                          </div>
                        </div>
                        {showHint && (
                          <div className="scanner-hint">
                            <i className="fas fa-camera me-2"></i>
                            <span>Đang quét...</span>
                          </div>
                        )}

                      </div>
                    ) : (
                      <div className="scanner-processing">
                        <i className="fas fa-spinner fa-spin"></i>
                        <p>Đang xử lý...</p>
                      </div>
                    )}
                  </div>

                  {status && (
                    <div className={`alert alert-${status.type} mt-3`}>
                      <i className={`fas ${status.type === 'success' ? 'fa-check-circle' :
                        status.type === 'danger' ? 'fa-exclamation-circle' :
                          'fa-info-circle'
                        } me-2`}></i>
                      {status.message}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side - Information (Larger) */}
            <div className="col-12 col-lg-7 col-xl-8 info-section">
              <div className="info-content p-4 p-lg-5">

                {/* Header */}
                <div className="info-header mb-5">
                  <h1 className="info-title">Hệ Thống Order Thông Minh</h1>
                  <div className="divider"></div>
                  <p className="info-tagline">Trải nghiệm ẩm thực đẳng cấp 5 sao</p>
                </div>

                {/* Service Info */}
                <div className="service-cards row g-4 mb-5">
                  <div className="col-md-6">
                    <div className="service-card">
                      <div className="service-icon">
                        <i className="fas fa-qrcode"></i>
                      </div>
                      <h4>Cách Sử Dụng</h4>
                      <ol className="service-steps">
                        <li>Quét mã QR trên bàn</li>
                        <li>Xem menu và chọn món</li>
                        <li>Xác nhận đơn hàng</li>
                        <li>Chờ món được phục vụ</li>
                      </ol>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="service-card">
                      <div className="service-icon">
                        <i className="fas fa-concierge-bell"></i>
                      </div>
                      <h4>Dịch Vụ Phục Vụ</h4>
                      <ul className="service-list">
                        <li><i className="fas fa-check"></i> Phục vụ tận bàn chu đáo</li>
                        <li><i className="fas fa-check"></i> Tư vấn menu chuyên nghiệp</li>
                        <li><i className="fas fa-check"></i> Đảm bảo vệ sinh an toàn</li>
                        <li><i className="fas fa-check"></i> Hỗ trợ 24/7</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="payment-section mb-5">
                  <h3 className="section-title">
                    <i className="fas fa-credit-card me-2"></i>
                    Phương Thức Thanh Toán
                  </h3>
                  <div className="payment-cards row g-3">
                    <div className="col-md-6">
                      <div className="payment-card">
                        <div className="payment-badge">Phổ Biến</div>
                        <div className="payment-icon vnpay">
                          <i className="fas fa-mobile-alt"></i>
                        </div>
                        <h5>VNPAY</h5>
                        <p>Thanh toán trực tuyến ngay sau khi order</p>
                        <ul className="payment-benefits">
                          <li><i className="fas fa-bolt"></i> Nhanh chóng, tiện lợi</li>
                          <li><i className="fas fa-shield-alt"></i> Bảo mật tuyệt đối</li>
                          <li><i className="fas fa-gift"></i> Ưu đãi độc quyền</li>
                          <li><i className="fas fa-receipt"></i> Hóa đơn điện tử</li>
                        </ul>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="payment-card">
                        <div className="payment-icon cash">
                          <i className="fas fa-hand-holding-usd"></i>
                        </div>
                        <h5>Thanh Toán Tại Quầy</h5>
                        <p>Trả tiền sau khi dùng bữa xong</p>
                        <ul className="payment-benefits">
                          <li><i className="fas fa-clock"></i> Thanh toán khi hoàn tất</li>
                          <li><i className="fas fa-money-bill-wave"></i> Tiền mặt hoặc thẻ</li>
                          <li><i className="fas fa-user-tie"></i> Nhân viên hỗ trợ</li>
                          <li><i className="fas fa-file-invoice"></i> Xuất hóa đơn VAT</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Categories */}
                <div className="categories-section mb-5">
                  <h3 className="section-title">
                    <i className="fas fa-layer-group me-2"></i>
                    Danh Mục Món Ăn
                  </h3>

                  <div className="row g-4">
                    {categories.map((cat) => (
                      <div key={cat.categoryId} className="col-sm-6 col-md-4 col-lg-3">
                        <div
                          className="category-card"
                          onClick={() =>
                            navigate(`/menu?categoryId=${cat.categoryId}`)
                          }
                        >
                          {/* IMAGE – GIỐNG HOME */}
                          {cat.images?.length > 0 && (
                            <img
                              src={`http://localhost:8080${cat.images[0].imageUrl}`}
                              alt={cat.name}
                              className="category-img"
                            />
                          )}

                          <div className="category-body">
                            <h6>{cat.name}</h6>
                            <p>{cat.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Restaurant Info */}
                <div className="restaurant-info">
                  <div className="row g-4">
                    <div className="col-md-4">
                      <div className="info-item">
                        <i className="fas fa-map-marker-alt"></i>
                        <h6>Địa Chỉ</h6>
                        <p>123 Đường Lê Lợi, Q.1, TP.HCM</p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="info-item">
                        <i className="fas fa-phone-alt"></i>
                        <h6>Hotline</h6>
                        <p>1900 xxxx</p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="info-item">
                        <i className="fas fa-clock"></i>
                        <h6>Giờ Mở Cửa</h6>
                        <p>08:00 - 22:00 hàng ngày</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
          /* Category Cards */
.category-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  height: 100%;
  transition: all 0.3s ease;
}

.category-card:hover {
  transform: translateY(-6px);
  border-color: rgba(212, 175, 55, 0.6);
}

.category-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.category-body {
  padding: 1rem;
  text-align: center;
}

.category-body h6 {
  color: #d4af37;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.category-body p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}


        .premium-container {
          font-family: 'Montserrat', sans-serif;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          min-height: 100vh;
        }

        /* Scanner Section */
        .scanner-section {
          background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
          border-right: 1px solid rgba(212, 175, 55, 0.1);
        }

        .scanner-wrapper {
          max-width: 450px;
        }

        .restaurant-logo {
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

        .restaurant-logo i {
          font-size: 2.5rem;
          color: #000;
        }

        .welcome-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 0.5rem;
          letter-spacing: 1px;
        }

        .welcome-subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1rem;
        }

        .scanner-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 25px;
          padding: 1.5rem;
          border: 1px solid rgba(212, 175, 55, 0.2);
        }

        .scanner-box {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          border-radius: 20px;
          overflow: hidden;
          background: #000;
        }

        .scanner-active,
        .scanner-processing {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .scanner-processing {
          flex-direction: column;
          color: #d4af37;
        }

        .scanner-processing i {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .scanner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .scan-frame {
          position: relative;
          width: 70%;
          height: 70%;
        }

        .corner {
          position: absolute;
          width: 40px;
          height: 40px;
          border: 3px solid #d4af37;
          animation: cornerPulse 2s ease-in-out infinite;
        }

        .corner-tl { top: 0; left: 0; border-right: none; border-bottom: none; border-radius: 15px 0 0 0; }
        .corner-tr { top: 0; right: 0; border-left: none; border-bottom: none; border-radius: 0 15px 0 0; animation-delay: 0.5s; }
        .corner-bl { bottom: 0; left: 0; border-right: none; border-top: none; border-radius: 0 0 0 15px; animation-delay: 1s; }
        .corner-br { bottom: 0; right: 0; border-left: none; border-top: none; border-radius: 0 0 15px 0; animation-delay: 1.5s; }

        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          box-shadow: 0 0 10px #d4af37;
          animation: scanMove 2s ease-in-out infinite;
        }

        @keyframes scanMove {
          0%, 100% { top: 0; }
          50% { top: calc(100% - 2px); }
        }

        @keyframes cornerPulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        .scanner-hint {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          padding: 10px 20px;
          border-radius: 20px;
          color: #fff;
          font-size: 0.9rem;
          border: 1px solid rgba(212, 175, 55, 0.3);
        }

        /* Info Section */
        .info-section {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          overflow-y: auto;
          max-height: 100vh;
        }

        .info-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .info-header {
          text-align: center;
          padding-bottom: 2rem;
        }

        .info-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: #d4af37;
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .divider {
          width: 100px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
          margin: 1rem auto;
        }

        .info-tagline {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.2rem;
          font-style: italic;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #d4af37;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        /* Service Cards */
        .service-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          padding: 2rem;
          height: 100%;
          transition: transform 0.3s ease;
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.5);
        }

        .service-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .service-icon i {
          font-size: 1.8rem;
          color: #000;
        }

        .service-card h4 {
          color: #d4af37;
          font-size: 1.3rem;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .service-steps {
          color: rgba(255, 255, 255, 0.8);
          padding-left: 1.2rem;
        }

        .service-steps li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }

        .service-list {
          list-style: none;
          padding: 0;
          color: rgba(255, 255, 255, 0.8);
        }

        .service-list li {
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
        }

        .service-list i {
          color: #d4af37;
          margin-right: 0.5rem;
        }

        /* Payment Cards */
        .payment-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          padding: 2rem;
          height: 100%;
          position: relative;
          transition: transform 0.3s ease;
        }

        .payment-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.5);
        }

        .payment-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: linear-gradient(135deg, #d4af37, #f4d03f);
          color: #000;
          padding: 5px 15px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .payment-icon {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .payment-icon.vnpay {
          background: linear-gradient(135deg, #0066cc, #0052a3);
        }

        .payment-icon.cash {
          background: linear-gradient(135deg, #28a745, #1e7e34);
        }

        .payment-icon i {
          font-size: 2rem;
          color: #fff;
        }

        .payment-card h5 {
          color: #d4af37;
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .payment-card p {
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 1rem;
        }

        .payment-benefits {
          list-style: none;
          padding: 0;
          color: rgba(255, 255, 255, 0.8);
        }

        .payment-benefits li {
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
        }

        .payment-benefits i {
          color: #d4af37;
          margin-right: 0.5rem;
          width: 20px;
        }

        /* Dishes */
        .dish-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 15px;
          padding: 1.5rem;
          text-align: center;
          height: 100%;
          position: relative;
          transition: transform 0.3s ease;
        }

        .dish-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 175, 55, 0.5);
        }

        .dish-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: linear-gradient(135deg, #ff4444, #cc0000);
          color: #fff;
          padding: 3px 10px;
          border-radius: 15px;
          font-size: 0.7rem;
          font-weight: 600;
        }

        .dish-icon {
          font-size: 2.5rem;
          color: #d4af37;
          margin-bottom: 1rem;
        }

        .dish-card h6 {
          color: #d4af37;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .dish-desc {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin: 0;
        }

        /* Restaurant Info */
        .restaurant-info {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 20px;
          padding: 2rem;
        }

        .info-item {
          text-align: center;
        }

        .info-item i {
          font-size: 2rem;
          color: #d4af37;
          margin-bottom: 0.5rem;
        }

        .info-item h6 {
          color: #d4af37;
          font-size: 1rem;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .info-item p {
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
          font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 991px) {
          .scanner-section {
            border-right: none;
            border-bottom: 1px solid rgba(212, 175, 55, 0.1);
          }

          .info-title {
            font-size: 2rem;
          }

          .section-title {
            font-size: 1.5rem;
          }
        }

        @media (max-width: 575px) {
          .welcome-title {
            font-size: 1.5rem;
          }

          .info-title {
            font-size: 1.5rem;
          }

          .section-title {
            font-size: 1.3rem;
          }

          .service-card,
          .payment-card {
            padding: 1.5rem;
          }
        }

        /* Scrollbar */
        .info-section::-webkit-scrollbar {
          width: 8px;
        }

        .info-section::-webkit-scrollbar-track {
          background: #1a1a1a;
        }

        .info-section::-webkit-scrollbar-thumb {
          background: #d4af37;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default ScanQR;