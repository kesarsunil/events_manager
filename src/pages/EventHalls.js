import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import '../styles/eventHalls.css';

function EventHalls() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedHall, setSelectedHall] = useState(null);
  const [halls, setHalls] = useState([]);

  // Load initial data from localStorage or set default data
  useEffect(() => {
    const storedHalls = localStorage.getItem('eventHalls');
    if (storedHalls) {
      // If data exists in localStorage, load that
      setHalls(JSON.parse(storedHalls));
    } else {
      // Otherwise, load the initial default data below
      const initialHalls = [
        {
          id: 1,
          name: "K. S. Krishnan Auditorium",
          capacity: "500 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Stage lighting", "Sound system", "Air conditioning", "Projector"],
          price: "₹15000",
          currentBooking: null // Ensure booking is null
        },
        {
          id: 2,
          name: "Dr. V. Vasudevan Seminar Hall",
          capacity: "200 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Projector", "Audio system", "Air conditioning"],
          price: "₹8000",
          currentBooking: null // Ensure booking is null
        },
        {
          id: 3,
          name: "Admin Block Seminar Hall",
          capacity: "150 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Conference setup", "Projector", "Air conditioning"],
          price: "₹6000",
          currentBooking: null // Ensure booking is null
        },
        {
          id: 4,
          name: "Srinivasa Ramanujam Block Seminar Hall",
          capacity: "250 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Digital podium", "Sound system", "Air conditioning"],
          price: "₹10000",
          currentBooking: null // Ensure booking is null
        },
        {
          id: 5,
          name: "Dr. A. P. J. Abdul Kalam Block Seminar Hall",
          capacity: "300 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Interactive display", "Sound system", "Air conditioning"],
          price: "₹12000",
          currentBooking: null // Ensure booking is null
        },
        {
          id: 6,
          name: "Dr. S. Radha Krishnan Senate Hall",
          capacity: "400 seats",
          status: "Available", // Ensure status is "Available"
          features: ["Conference system", "Video walls", "Air conditioning"],
          price: "₹20000",
          currentBooking: null // Ensure booking is null
        }
      ];
      // Set the component state to these defaults
      setHalls(initialHalls);
      // Also, save these defaults to localStorage for the first load
      localStorage.setItem('eventHalls', JSON.stringify(initialHalls));
    }
  }, []); // This effect runs once on component mount

  // Listen for changes in localStorage from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'eventHalls') {
        const updatedHalls = JSON.parse(e.newValue);
        setHalls(updatedHalls);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    purpose: '',
    transactionId: '',
    paymentScreenshot: null
  });

  const handleBooking = (hall) => {
    if (hall.status !== "Available") {
      alert("This hall is not available for booking at the moment.");
      return;
    }
    setSelectedHall(hall);
    setShowBookingForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    setBookingForm(prev => ({
      ...prev,
      paymentScreenshot: e.target.files[0]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedHall = {
      ...selectedHall,
      status: "Pending",
      currentBooking: {
        name: bookingForm.name,
        email: bookingForm.email,
        phone: bookingForm.phone,
        date: bookingForm.date,
        purpose: bookingForm.purpose,
        transactionId: bookingForm.transactionId,
        bookingDate: new Date().toISOString()
      }
    };

    const updatedHalls = halls.map(hall => 
      hall.id === selectedHall.id ? updatedHall : hall
    );

    // Update both state and localStorage
    setHalls(updatedHalls);
    localStorage.setItem('eventHalls', JSON.stringify(updatedHalls));

    // Reset form and close modal
    setShowBookingForm(false);
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      purpose: '',
      transactionId: '',
      paymentScreenshot: null
    });

    alert('Booking request submitted successfully! Waiting for admin approval.');
  };

  const handleResetAllBookings = () => {
    // Optional: Add confirmation before resetting
    const confirmReset = window.confirm(
      "Are you sure you want to reset ALL hall bookings? This will set all halls to 'Available' and remove current booking details."
    );

    if (confirmReset) {
      // Create a new array with all halls reset
      const resetHalls = halls.map(hall => ({
        ...hall, // Keep existing details like name, capacity, features, price
        status: "Available",
        currentBooking: null
      }));

      // Update the component state
      setHalls(resetHalls);

      // Update localStorage to persist the changes
      localStorage.setItem('eventHalls', JSON.stringify(resetHalls));

      alert('All hall bookings have been reset to Available.'); // Optional: Success message
    }
  };

  return (
    <div>
      <Navbar />
      <div className="event-halls-container">
        <div className="event-halls-header">
          <h1>Event Halls</h1>
          <p>Browse and book our premium event spaces</p>
          <button 
            onClick={handleResetAllBookings} 
            className="reset-all-btn" 
            style={{ marginTop: '1rem' }}
          >
            Reset All Bookings to Available
          </button>
        </div>

        <div className="halls-grid">
          {halls.map((hall) => (
            <div key={hall.id} className="hall-card">
              <div className="hall-status" data-status={hall.status.toLowerCase()}>
                {hall.status}
              </div>
              <div className="hall-content">
                <h3>{hall.name}</h3>
                <p className="hall-capacity">{hall.capacity}</p>
                <p className="hall-price">{hall.price}</p>
                <div className="hall-features">
                  {hall.features.map((feature, index) => (
                    <span key={index} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
                <button 
                  className="book-hall-btn"
                  onClick={() => handleBooking(hall)}
                  disabled={hall.status !== "Available"}
                >
                  {hall.status === "Available" ? "Book Now" : "Not Available"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {showBookingForm && selectedHall && (
          <div className="booking-modal">
            <div className="booking-form">
              <h2>Book {selectedHall.name}</h2>
              <button className="close-btn" onClick={() => setShowBookingForm(false)}>×</button>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={bookingForm.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={bookingForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={bookingForm.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Event Date</label>
                  <input
                    type="date"
                    name="date"
                    value={bookingForm.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Event Purpose</label>
                  <textarea
                    name="purpose"
                    value={bookingForm.purpose}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="payment-details">
                  <h3>Payment Information</h3>
                  <p>Amount to be paid: {selectedHall.price}</p>
                  <p>Account Number: 123456789012</p>
                  <p>IFSC Code: ABCD0001234</p>
                  <p>Account Name: EventMarket Halls</p>
                </div>

                <div className="form-group">
                  <label>Transaction ID</label>
                  <input
                    type="text"
                    name="transactionId"
                    value={bookingForm.transactionId}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Payment Screenshot</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                  />
                </div>

                <div className="button-group">
                  <button type="button" onClick={() => setShowBookingForm(false)}>Cancel</button>
                  <button type="submit">Submit Booking</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventHalls; 