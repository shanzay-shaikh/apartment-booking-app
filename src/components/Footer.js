import React from "react";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-title"> The Loftique</h2>
        <p className="footer-tagline">Find your dream apartment with ease and confidence.</p>

        <div className="footer-contact">
          <p>Email: info@TheLoftique.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Address: Block 5, Clifton, Karachi, Pakistan</p>
        </div>

        <div className="footer-socials">
          <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} TheLoftique. All rights reserved.</p>

        <button className="scroll-top-btn" onClick={scrollToTop}>↑ Top</button>
      </div>
    </footer>
  );
};

export default Footer;
