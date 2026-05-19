import React from "react";
import "./Hotel.css";
import { FaSpa, FaUtensils, FaSwimmer, FaBed, FaWifi, FaCocktail } from "react-icons/fa";

const hotelFeatures = [
  {
    icon: <FaBed />,
    title: "Luxury Rooms",
    desc: "Comfortable rooms with elegant interior and scenic views.",
  },
  {
    icon: <FaSpa />,
    title: "Spa & Wellness",
    desc: "Relax and rejuvenate with our full-service spa treatments.",
  },
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "Enjoy gourmet meals from our world-class chefs.",
  },
  {
    icon: <FaSwimmer />,
    title: "Swimming Pool",
    desc: "Dive into our temperature-controlled luxury pool.",
  },
  {
    icon: <FaWifi />,
    title: "Free Wi-Fi",
    desc: "Stay connected with high-speed internet throughout the hotel.",
  },
  {
    icon: <FaCocktail />,
    title: "Lounge Bar",
    desc: "Unwind at our stylish bar with signature cocktails.",
  },
];

const Hotel = () => {
  return (
    <section className="hotel-section">
      <h2>The Loftique</h2>
      <p className="hotel-description">
        Welcome to our luxurious apartments, where comfort blends with style. Whether for business or leisure, enjoy a stay that feels like home.
      </p>
      <div className="hotel-grid">
        {hotelFeatures.map((item, index) => (
          <div key={index} className="hotel-card">
            <div className="icon">{item.icon}</div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hotel;
