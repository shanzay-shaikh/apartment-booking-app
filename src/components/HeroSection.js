import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="hero-section"
      style={{
        backgroundImage: "url('/images/herosec.jpg')",
      }}
    >
      <div className="overlay"></div> {/* Dark blur overlay */}
      <div className="hero-content">
        <h2>Find Your Dream Apartment</h2>
        <p>Modern. Comfortable. Affordable.</p>
        <a href="#gallery" className="hero-button" style={{ textDecoration: 'none', display: 'inline-block' }}>Book Now</a>
      </div>
    </section>
  );
};

export default HeroSection;