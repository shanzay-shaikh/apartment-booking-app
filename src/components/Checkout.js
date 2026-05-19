import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const {
    cartItems,
    showCheckout,
    setShowCheckout,
    removeFromCart, // ✅ import cancel function
  } = useContext(CartContext);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookings, setBookings] = useState([]);
  const [showBookingList, setShowBookingList] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("apartmentBookings")) || [];
    setBookings(storedBookings);
  }, []);

  const handleBooking = (e) => {
    e.preventDefault();

    const newBooking = {
      name,
      date,
      time,
      apartments: cartItems,
      total,
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem("apartmentBookings", JSON.stringify(updatedBookings));

    setName("");
    setDate("");
    setTime("");
    alert("Booking successful!");
  };

  const handleCancelBooking = (indexToRemove) => {
    const updated = bookings.filter((_, i) => i !== indexToRemove);
    setBookings(updated);
    localStorage.setItem("apartmentBookings", JSON.stringify(updated));
  };

  const handleExportCSV = () => {
    if (bookings.length === 0) return;

    const rows = [
      ["Name", "Date", "Time", "Apartments", "Total"],
      ...bookings.map((b) => [
        b.name,
        b.date,
        b.time,
        b.apartments.map((a) => `${a.title} ($${a.price})`).join(" | "),
        `$${b.total}`,
      ]),
    ];

    const csvContent = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");

    link.setAttribute("href", URL.createObjectURL(blob));
    link.setAttribute("download", "apartment_bookings.csv");
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearAllBookings = () => {
    const confirmClear = window.confirm("Are you sure you want to clear all bookings?");
    if (confirmClear) {
      localStorage.removeItem("apartmentBookings");
      setBookings([]);
      alert("All bookings cleared.");
    }
  };

  const filteredBookings = bookings.filter((b) =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!showCheckout) return null;

  return (
    <div className="checkout-overlay">
      <div className="checkout-box">
        <button className="close-btn" onClick={() => setShowCheckout(false)}>X</button>
        <h2>Your Booking</h2>

        {/* Booking list toggle & actions */}
        {bookings.length > 0 && (
          <>
            <button
              className="toggle-list-btn"
              onClick={() => setShowBookingList(!showBookingList)}
            >
              {showBookingList ? "Hide Booking List" : "Show Booking List"}
            </button>

            <div className="booking-actions">
              <button className="csv-btn" onClick={handleExportCSV}>Export to CSV</button>
              <button className="clear-btn" onClick={handleClearAllBookings}>Clear All</button>
            </div>
          </>
        )}

        {/* Booking list */}
        {showBookingList && bookings.length > 0 ? (
          <>
            <input
              type="text"
              className="search-bar"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="booking-history scrollable">
              <h3>All Bookings:</h3>
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking, index) => (
                  <div key={index} className="booking-entry">
                    <p><strong>Name:</strong> {booking.name}</p>
                    <p><strong>Date:</strong> {booking.date}</p>
                    <p><strong>Time:</strong> {booking.time}</p>
                    <ul>
                      {booking.apartments.map((apt, i) => (
                        <li key={i}>{apt.title} — ${apt.price}</li>
                      ))}
                    </ul>
                    <p><strong>Total:</strong> ${booking.total}</p>
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancelBooking(index)}
                    >
                      Cancel Booking
                    </button>
                  </div>
                ))
              ) : (
                <p>No matching bookings found.</p>
              )}
            </div>
          </>
        ) : cartItems.length === 0 ? (
          <p>No apartments booked yet.</p>
        ) : (
          <>
            <ul className="cart-apartment-list">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-apartment-item">
                  <strong>{item.title}</strong> — ${item.price}
                  <button
                    className="cancel-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Cancel
                  </button>
                </li>
              ))}
            </ul>

            <h3>Total: ${total}</h3>

            <form className="booking-form" onSubmit={handleBooking}>
              <div className="form-group">
                <label>Your Name:</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Booking Date:</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Booking Time:</label>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Payment Method:</label>
                <select required>
                  <option>Credit Card</option>
                  <option>PayPal</option>
                  <option>Cash on Arrival</option>
                </select>
              </div>

              <button type="submit" className="submit-btn">Confirm Booking</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;
