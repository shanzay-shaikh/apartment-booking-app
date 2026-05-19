import React from "react";
import "./ApartmentsCard.css";

const ApartmentsCard = () => {
  return (
    <section className="apartment-section">
      <div className="apartment-blur" />
      <h2 className="apartment-heading">Top Apartments</h2>
      <div className="apartment-list">
        <div className="apartment-card">
          <h3>City View Apartment</h3>
          <p>2 Beds, 2 Baths – Downtown</p>
        </div>
        <div className="apartment-card">
          <h3>Green Villa</h3>
          <p>3 Beds, Garden – Suburbs</p>
        </div>
        <div className="apartment-card">
          <h3>Studio One</h3>
          <p>1 Bed – Compact & Modern</p>
        </div>
      </div>
    </section>
  );
};

export default ApartmentsCard;
