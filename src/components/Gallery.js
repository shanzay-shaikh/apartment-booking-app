import React, { useState, useContext } from "react";
import "./Gallery.css";
import { CartContext } from "../context/CartContext"; // if you're using cart
import { FaMoneyBillWave, FaBed, FaPalette, FaMapMarkerAlt } from "react-icons/fa";

const apartments = [
  {
    id: 1,
    title: "Ocean View Suite",
    price: 120,
    img: "/images/ap1.webp",
    rooms: 2,
    theme: "Coastal",
    location: "Karachi Sea View"
  },
  {
    id: 2,
    title: "Mountain Lodge",
    price: 100,
    img: "/images/ap2.webp",
    rooms: 3,
    theme: "Rustic",
    location: "Murree Hills"
  },
  {
    id: 3,
    title: "City Deluxe",
    price: 90,
    img: "/images/ap3.webp",
    rooms: 2,
    theme: "Modern Urban",
    location: "Gulberg, Lahore"
  },
  {
    id: 4,
    title: "Forest Hideout",
    price: 80,
    img: "/images/ap4.webp",
    rooms: 1,
    theme: "Jungle Retreat",
    location: "Changa Manga"
  },
  {
    id: 5,
    title: "Cozy Studio",
    price: 75,
    img: "/images/ap5.webp",
    rooms: 1,
    theme: "Minimalist",
    location: "F-10, Islamabad"
  },
  {
    id: 6,
    title: "Skyline Penthouse",
    price: 150,
    img: "/images/ap6.webp",
    rooms: 4,
    theme: "Luxury High-rise",
    location: "Clifton, Karachi"
  },
  {
    id: 7,
    title: "Vintage Loft",
    price: 95,
    img: "/images/ap7.webp",
    rooms: 2,
    theme: "Industrial Vintage",
    location: "Saddar, Lahore"
  },
  {
    id: 8,
    title: "Lake Cottage",
    price: 110,
    img: "/images/ap8.webp",
    rooms: 3,
    theme: "Nature",
    location: "Rawal Lake, Islamabad"
  },
  {
    id: 9,
    title: "Countryside Inn",
    price: 85,
    img: "/images/ap9.webp",
    rooms: 2,
    theme: "Farm Style",
    location: "Thatta Countryside"
  },
  {
    id: 10,
    title: "Modern Flat",
    price: 98,
    img: "/images/ap10.webp",
    rooms: 2,
    theme: "Contemporary",
    location: "DHA Phase 6, Lahore"
  },
  {
    id: 11,
    title: "Beach Paradise",
    price: 130,
    img: "/images/ap11.webp",
    rooms: 3,
    theme: "Beachfront",
    location: "Hawkes Bay, Karachi"
  },
  {
    id: 12,
    title: "Desert Retreat",
    price: 105,
    img: "/images/ap12.webp",
    rooms: 2,
    theme: "Desert Oasis",
    location: "Cholistan Desert"
  }
];

const Gallery = () => {
  const [openDetailsId, setOpenDetailsId] = useState(null);
  const { addToCart, setShowCheckout } = useContext(CartContext); // use if using cart

  const handleToggleDetails = (id) => {
    setOpenDetailsId((prev) => (prev === id ? null : id));
  };

  const handleBook = (apt) => {
    addToCart(apt);
    setShowCheckout(false);
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-heading">
        <h2>Our Luxurious Apartments</h2>
        <p>
          Step into a world of elegance and comfort. Our premium apartments blend modern luxury with timeless charm  perfect for business stays, romantic getaways, or peaceful retreats.
        </p>
      </div>

      <div className="apartment-grid">
        {apartments.map((apt) => (
          <div key={apt.id} className="apartment-card">
            <div className="img-container">
              <img src={apt.img} alt={apt.title} className="apt-img" />
              
              {/* Details Overlay */}
              <div className={`apt-details-overlay ${openDetailsId === apt.id ? "show" : ""}`}>
                <div className="detail-item">
                  <FaMoneyBillWave className="detail-icon" />
                  <span><strong>Price:</strong> ${apt.price} / night</span>
                </div>
                <div className="detail-item">
                  <FaBed className="detail-icon" />
                  <span><strong>Rooms:</strong> {apt.rooms} Bedrooms</span>
                </div>
                <div className="detail-item">
                  <FaPalette className="detail-icon" />
                  <span><strong>Theme:</strong> {apt.theme}</span>
                </div>
                <div className="detail-item">
                  <FaMapMarkerAlt className="detail-icon" />
                  <span><strong>Location:</strong> {apt.location}</span>
                </div>
              </div>
            </div>

            <div className="card-content">
              <h4>{apt.title}</h4>

              <div className="buttons-row">
                <button
                  className="view-details-btn"
                  onClick={() => handleToggleDetails(apt.id)}
                >
                  {openDetailsId === apt.id ? "Hide Details" : "View Details"}
                </button>

                <button
                  className="book-btn"
                  onClick={() => handleBook(apt)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
