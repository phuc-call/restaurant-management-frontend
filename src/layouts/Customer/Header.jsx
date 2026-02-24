import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../../assets/css/header.css"
const Header = () => {
  return (
    <Navbar expand="lg" fixed="top" className="custom-header white-header">
      <Container>
    <Navbar.Brand as={Link} to="/" className="brand-gold">
  <i className="fas fa-crown me-2"></i>
  Golden Spoon Restaurant
</Navbar.Brand>

        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
          
            <Nav.Link as={Link} to="/ScanQR">
              Menu
            </Nav.Link>
            <Nav.Link as={Link} to="/BookingPage">
              Reservations
            </Nav.Link>
            <Nav.Link as={Link} to="/ViewMenu">
              View menu
            </Nav.Link>
          </Nav>

          <Nav className="ms-auto d-flex align-items-center gap-3">
            <Nav.Link as={Link} to="/login">
              Login
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/register"
              className="btn-gold text-white px-3 py-1 border-0"
            >
              Register
            </Nav.Link>

            <Nav.Link role="button" className="icon-btn">
              <FaSearch size={18} />
            </Nav.Link>

            <Nav.Link role="button" className="icon-btn">
              <FaShoppingCart size={20} />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
