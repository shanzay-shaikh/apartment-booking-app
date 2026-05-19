import React from "react";
import "./Features.css";

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="image-container">
        <img
          src="/images/bedroom.webp"
          alt="Bedroom"
          className="main-image"
        />
        <img
          src="/images/dinningroom.webp"
          alt="Dinning Room"
          className="overlay-image"
        />
      </div>
      <div className="text-content">
        <h4>Most Safe and Rated Apartments</h4>
        <p>
          Discover unmatched comfort in our beautifully designed apartments. Each space is curated with luxury furniture, scenic views, and modern amenities to make your stay truly memorable.
        </p>
        <p>
          Experience elevated living in our thoughtfully crafted apartments, featuring premium interiors, stunning views, and all the comforts of modern life.
        </p>
        <div className="camel-box">
          <p>
            ✓ Spacious layouts<br />
            ✓ Stylish interiors<br />
            ✓ Serene atmosphere
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
