import React, { useEffect, useState } from "react";


import { useNavigate } from "react-router-dom";

import {
  Card,
  Row,
  Col,
  Spinner,
  Badge,
  Button,
  Modal,
  Alert,
} from "react-bootstrap";
import {
  BarChart3,
  CalendarDays,
  AlertTriangle,
  Award,
  FileText,
  Bell,
  Settings,
  Gift,
} from "lucide-react";
import PageWrapper from "../../components/common/PageWrapper";
import { getMyProfile } from "../../service/authService";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFeature, setActiveFeature] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    getMyProfile()
      .then(setProfile)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  const avatarChar = profile?.userName?.charAt(0)?.toUpperCase() || "U";


  return (
    <PageWrapper>
      <div className="p-4">
        {/* ================= PROFILE ================= */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Body>
            <Row className="align-items-center">
              <Col md={2} className="text-center mb-3 mb-md-0">
                <div
                  className="mx-auto d-flex align-items-center justify-content-center"
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #198754, #0d6efd)",
                    color: "white",
                    fontSize: 40,
                    fontWeight: 700,
                  }}
                >
                  {avatarChar}
                </div>
              </Col>

              <Col md={10}>
                <h5 className="fw-bold mb-1">{profile.userName}</h5>
                <div className="text-muted mb-2">{profile.email}</div>

                <div className="d-flex gap-2 mb-3">
                  {profile.roleNames?.map((r) => (
                    <Badge bg="success" key={r}>
                      {r}
                    </Badge>
                  ))}
                </div>

                <Row className="gy-2">
                  <Col md={4}>
                    <div className="text-muted small">Số điện thoại</div>
                    <div className="fw-semibold">
                      {profile.phone || "Chưa cập nhật"}
                    </div>
                  </Col>

                  <Col md={8}>
                    <div className="text-muted small">Địa chỉ</div>
                    <div className="fw-semibold">
                      {profile.address
                        ? `${profile.address.street}, ${profile.address.ward}, ${profile.address.district}`
                        : "Chưa có địa chỉ"}
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* ================= FEATURES ================= */}
        <Row className="g-4">
          {/* Thống kê */}
          <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/activity")}

            >
              <Card.Body>
                <BarChart3 size={32} className="text-primary mb-2" />
                <h6 className="fw-semibold">Thống kê cá nhân</h6>
                <div className="text-muted small">
                  Hiệu suất & doanh thu
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Lịch */}
          <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/my-schedule")}
            >
              <Card.Body>
                <CalendarDays size={32} className="text-success mb-2" />
                <h6 className="fw-semibold">Lịch làm việc</h6>
                <div className="text-muted small">
                  Ca làm & phân công
                </div>
              </Card.Body>
            </Card>
          </Col>


          {/* Vi phạm */}
          {/* <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveFeature("violations")}
            >
              <Card.Body>
                <AlertTriangle size={32} className="text-warning mb-2" />
                <h6 className="fw-semibold">Lỗi / Vi phạm</h6>
                <div className="text-muted small">
                  Nhật ký & cảnh báo
                </div>
              </Card.Body>
            </Card>
          </Col> */}

          {/* Thành tích */}
          {/* <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveFeature("achievements")}
            >
              <Card.Body>
                <Award size={32} className="text-primary mb-2" />
                <h6 className="fw-semibold">Thành tích</h6>
                <div className="text-muted small">
                  Danh hiệu & khen thưởng
                </div>
              </Card.Body>
            </Card>
          </Col> */}

          {/* Báo cáo */}
          {/* <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveFeature("reports")}
            >
              <Card.Body>
                <FileText size={32} className="text-secondary mb-2" />
                <h6 className="fw-semibold">Báo cáo ca</h6>
                <div className="text-muted small">
                  Tổng kết cuối ca
                </div>
              </Card.Body>
            </Card>
          </Col> */}

          {/* Cài đặt */}
          {/* <Col md={4}>
            <Card
              className="h-100 border-0 shadow-sm rounded-4 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveFeature("settings")}
            >
              <Card.Body>
                <Settings size={32} className="text-dark mb-2" />
                <h6 className="fw-semibold">Cài đặt</h6>
                <div className="text-muted small">
                  Tùy chỉnh cá nhân
                </div>
              </Card.Body>
            </Card>
          </Col> */}
        </Row>

        {/* ================= OVERLOAD MODAL ================= */}
        <Modal
          show={!!activeFeature}
          onHide={() => setActiveFeature(null)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Tính năng đang phát triển</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Alert variant="info" className="mb-0">
              🚧 Chức năng này sẽ được hoàn thiện ở các phiên bản tiếp theo.
            </Alert>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setActiveFeature(null)}>
              Đóng
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </PageWrapper>
  );
};

export default ProfilePage;
