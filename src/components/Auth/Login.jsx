import React, { useState } from "react";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Card,
  Alert,
} from "react-bootstrap";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "../../assets/css/auth.css";
import CONFIG from "../../config";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/public/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        setSuccess("Login successful!");
        localStorage.setItem("token", data["jwt-token"]);

        // Gọi API /auth/me để lấy thông tin user + roleNames
        const userRes = await fetch(`${CONFIG.API_BASE_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${data["jwt-token"]}`,
          },
        });

        const user = await userRes.json();
        // 🔐 Lưu thông tin đăng nhập
        localStorage.setItem("role", user.roleNames?.[0]); // ADMIN / MANAGER / STAFF
        localStorage.setItem("position", user.position);   // KITCHEN / SERVICE / COUNTER


        // Điều hướng theo role
        if (user.roleNames?.includes("ADMIN")) {
          navigate("/admin/dashboard");
        } else if (user.roleNames?.includes("MANAGER")) {
          navigate("/manager/dashboard");
        } else if (user.roleNames?.includes("STAFF")) {
          if (user.roleNames?.includes("STAFF")) {
            if (user.position === "KITCHEN") {
              navigate("/kitchen/dashboard");
            } else {
              navigate("/staff/dashboard");
            }
          }

        } else {
          navigate("/");
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError("Error connecting to server");
    }
  };

  return (
    <Container className="auth-wrapper">
      <Row className="justify-content-md-center">
        <Col xs={12} md={6} lg={5}>
          <Card className="auth-card">
            <h2 className="auth-title">Login</h2>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit} noValidate>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <div className="input-group">
                  <span className="input-group-text auth-icon">
                    <FaEnvelope />
                  </span>
                  <Form.Control
                    type="text"
                    name="email"
                    className="auth-input"
                    value={formData.email}
                    onChange={handleChange}

                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Password</Form.Label>
                <div className="input-group">
                  <span className="input-group-text auth-icon">
                    <FaLock />
                  </span>
                  <Form.Control
                    type="password"
                    name="password"
                    className="auth-input"
                    value={formData.password}
                    onChange={handleChange}

                  />
                </div>
              </Form.Group>

              <Button type="submit" className="auth-btn">
                Login
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default LoginForm;
