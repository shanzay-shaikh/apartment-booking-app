import React from "react";
import './Contact.css';

const Contact = () => {
  return (
    <section
      id="contact"
      className="contact-section"
      style={{
        backgroundImage: "url('/images/ap13.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="contact-overlay">
        <h3>Get in Touch</h3>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea rows="5" placeholder="Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
