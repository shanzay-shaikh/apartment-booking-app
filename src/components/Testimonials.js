import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Ayesha Khan",
      feedback: "Absolutely loved the apartment! Clean, modern, and very comfortable. Will definitely book again.",
    },
    {
      id: 2,
      name: "Ali Raza",
      feedback: "The location was perfect and the view was stunning. Highly recommended!",
    },
    {
      id: 3,
      name: "Sarah Ahmed",
      feedback: "Smooth booking process and helpful staff. 10/10 experience.",
    },
  ];

  return (
    <section id="testimonials" className="testimonials">
      <h4>What Our Clients Say</h4>
      <div className="testimonial-cards">
        {reviews.map((review) => (
          <div key={review.id} className="testimonial-card">
            <p className="feedback">"{review.feedback}"</p>
            <p className="client-name">- {review.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
