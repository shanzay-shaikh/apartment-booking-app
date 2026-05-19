import React from "react";
import './App.css';
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import Hotel from "./components/Hotel";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials"; // ✅ Import added
import Checkout from "./components/Checkout";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <CartProvider>
      <Navbar />
      <HeroSection />
      <Features />
      <Hotel />
      <Gallery />
      <Testimonials /> {/* ✅ Component added */}
      <Checkout />
      <Contact />
      <Footer />
    </CartProvider>
  );
}

export default App;
