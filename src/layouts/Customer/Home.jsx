import React, { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const Home = () => {
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          el.classList.add("shown");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <video
          className="hero-video"
          src={require("../../assets/videos/3769033-hd_1920_1080_25fps.mp4")}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero-overlay"></div>

        <div className="hero-content reveal">
          <h1 className="hero-title">A Symphony of Taste & Art</h1>
          <p className="hero-sub">
            Where Asian heritage meets modern culinary mastery.
          </p>

          <div className="hero-actions">
            <Button className="btn-gold-lg">View Menu</Button>
            <Button className="btn-outline-dark-lg">Reservations</Button>
          </div>
        </div>
      </section>

      {/* HIGHLIGHT */}
      <section className="highlight-section">
        <Container>
          <Row className="text-center">
            <Col md={4} className="highlight-card reveal">
              <img
                src={require("../../assets/icons/chef.png")}
                className="highlight-icon"
                alt="Chef"
              />
              <h3>Master Chefs</h3>
              <p>Experience culinary art crafted by world-class chefs.</p>
            </Col>

            <Col md={4} className="highlight-card reveal">
              <img
                src={require("../../assets/icons/restaurant.png")}
                className="highlight-icon"
                alt="Place"
              />
              <h3>Luxury Dining</h3>
              <p>
                A refined Indochine-inspired interior with premium ambience.
              </p>
            </Col>

            <Col md={4} className="highlight-card reveal">
              <img
                src={require("../../assets/icons/wine.png")}
                className="highlight-icon"
                alt="Wine"
              />
              <h3>Fine Wine</h3>
              <p>Exclusive wine collection curated by top sommeliers.</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* IMAGE SPLIT */}
      <section className="split-section">
        <Container>
          <Row className="align-items-center reveal">
            <Col md={6}>
              <img
                src={require("../../assets/images/Home1.jpg")}
                className="split-img"
                alt="Art Space"
              />
            </Col>

            <Col md={6}>
              <h2 className="split-title">An Artistic Culinary Space</h2>
              <p className="split-text">
                Our interior blends Asian heritage with a contemporary touch,
                creating a space where gastronomy becomes an experience.
              </p>
              <a href="/place" className="link-gold">
                Explore the Place →
              </a>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="dish-section">
        <Container>
          <h2 className="section-heading text-center reveal text-white">
            Signature Dishes
          </h2>

          <Row>
            <Col md={4} className="dish-card reveal">
              <img
                src={require("../../assets/images/Banner2.jpg")}
                alt="Dish"
              />
              <div className="dish-info">
                <h3>Lotus Crispy Duck</h3>
              </div>
            </Col>

            <Col md={4} className="dish-card reveal">
              <img src={require("../../assets/images/Home1.jpg")} alt="Dish" />
              <div className="dish-info">
                <h3>Black Angus Steak</h3>
              </div>
            </Col>

            <Col md={4} className="dish-card reveal">
              <img src={require("../../assets/images/Home2.jpg")} alt="Dish" />
              <div className="dish-info">
                <h3>Premium Sushi Set</h3>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;
