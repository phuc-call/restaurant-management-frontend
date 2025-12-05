import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import "../../assets/css/auth.css";
import CONFIG from "../../config";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/public/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) alert("Register successful!");
      else alert(data.message || "Register failed");
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <Container className="auth-wrapper">
      <Row className="justify-content-md-center">
        <Col xs={12} md={6} lg={5}>
          <Card className="auth-card">
            <h2 className="auth-title">Register</h2>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <div className="input-group">
                  <span className="input-group-text auth-icon">
                    <FaEnvelope />
                  </span>
                  <Form.Control
                    type="email"
                    name="email"
                    className="auth-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>User Name</Form.Label>
                <div className="input-group">
                  <span className="input-group-text auth-icon">
                    <FaUser />
                  </span>
                  <Form.Control
                    type="text"
                    name="userName"
                    className="auth-input"
                    value={formData.userName}
                    onChange={handleChange}
                    required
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
                    required
                  />
                </div>
              </Form.Group>

              <Button type="submit" className="auth-btn">
                Register
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegisterForm;
