import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const { cartItems, setShowCheckout } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <h1 className="logo"> The Loftique</h1>

      {/* Hamburger */}
      <div className="hamburger" onClick={toggleMenu}>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#hero" onClick={toggleMenu}>Home</a></li>
      
       
        <li><a href="#features" onClick={toggleMenu}>Features</a></li>
        <li><a href="#gallery" onClick={toggleMenu}>Gallery</a></li>
          <li><a href="#testimonials" onClick={toggleMenu}>Testimonials</a></li>
        <li
          onClick={() => {
            setShowCheckout(true);
            setMenuOpen(false);
          }}
          className="cart-badge"
        >
          Book Now 🛒
          <span className="badge">{cartItems.length}</span>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
