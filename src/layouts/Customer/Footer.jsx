import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="site-footer pt-5 pb-4">
      <Container>
        <h3 className="text-center fw-bolder mb-5 footer-title">
          ĐẶT BÀN TRỰC TUYẾN
        </h3>

        <Row className="mb-5 text-center text-md-start">
          <Col md={4} className="mb-4">
            <h5 className="fw-bold footer-heading">GIỜ HOẠT ĐỘNG</h5>
            <p>
              Thứ Hai - Thứ Sáu:{" "}
              <span className="footer-text">10:00 - 22:00</span>
            </p>
            <p>
              Thứ Bảy - Chủ Nhật:{" "}
              <span className="footer-text">09:00 - 23:00</span>
            </p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold footer-heading">LIÊN HỆ</h5>
            <p className="footer-text-small">
              123 Đường XYZ, Phường 456, Quận ABC, Thành phố DEF
            </p>
            <p className="footer-text">
              <span className="text-secondary">Điện thoại:</span> (028)
              482-985-779
            </p>
            <p className="footer-text">
              <span className="text-secondary">Email:</span>{" "}
              contact@restaurant.com
            </p>
          </Col>

          <Col md={4}>
            <Button className="footer-btn w-100 py-2 fw-bold mb-3">
              XEM THỰC ĐƠN & ĐẶT HÀNG
            </Button>

            <h5 className="fw-bold footer-heading">THEO DÕI CHÚNG TÔI</h5>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start fs-5">
              <a href="#" className="footer-social">
                <FaFacebookF />
              </a>
              <a href="#" className="footer-social">
                <FaInstagram />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="footer-line" />

        <Row className="mt-4 align-items-center text-center text-md-start">
          <Col md={8}>
            <h4 className="footer-brand">RESTAURANT</h4>
            <p className="footer-bottom-text">
              Nơi trải nghiệm ẩm thực truyền thống kết hợp tinh hoa hiện đại.
            </p>
          </Col>

          <Col md={4} className="text-md-end mt-3 mt-md-0">
            <p className="footer-bottom-text">
              © 2025 Restaurant Manager. Đã đăng ký Bản quyền.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
