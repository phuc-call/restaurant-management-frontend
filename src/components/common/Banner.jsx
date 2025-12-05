import React from "react";
import { Container, Button } from "react-bootstrap";
import "../../assets/css/Banner.css";

const Banner = () => {
  return (
    <section className="hero-section">
      <video
        className="hero-video"
        src={require("../../assets/videos/3769033-hd_1920_1080_25fps.mp4")}
        poster={require("../../assets/images/Banner1.jpg")}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="hero-overlay" />

      <Container className="hero-content">
        <h1 className="hero-title">Taste the Art of Living</h1>
        <p className="hero-subtitle">
          Trải nghiệm ẩm thực 5 sao trong không gian di sản đương đại.
        </p>

        <div className="d-flex justify-content-center gap-3 mt-4">
          <Button className="btn-gold">View Menu</Button>
          <Button className="btn-outline-white">Reservations</Button>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
