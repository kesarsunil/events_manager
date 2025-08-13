 import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import '../styles/booking.css';

function Booking() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addBookingRequest } = useEvents();

  const [bookingData, setBookingData] = useState({
    stallType: 'food',
    stallSize: 'small',
    requirements: '',
    preferredLocation: '',
    duration: '1',
    department: 'it'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const request = {
      ...bookingData,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      createdAt: new Date().toISOString(),
      date: new Date().toISOString(),
      title: `${bookingData.stallType.charAt(0).toUpperCase() + bookingData.stallType.slice(1)} Stall Request`
    };

    addBookingRequest(request);

    // Show success message
    document.querySelector('.success-animation').classList.add('show');

    // Redirect after delay
    setTimeout(() => {
      navigate('/user/dashboard');
    }, 2000);
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <div className="booking-header">
          <h2>Request a Stall</h2>
          <p>Fill in the details to request your stall booking</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Stall Type</label>
            <select 
              name="stallType" 
              value={bookingData.stallType}
              onChange={handleChange}
              required
            >
              <option value="food">Food Stall</option>
              <option value="tech">Tech Booth</option>
              <option value="craft">Craft Corner</option>
              <option value="game">Game Station</option>
            </select>
          </div>

          <div className="form-group">
            <label>Department</label>
            <select 
              name="department" 
              value={bookingData.department}
              onChange={handleChange}
              required
            >
              <option value="it">IT</option>
              <option value="cse">CSE</option>
              <option value="ece">ECE</option>
              <option value="eee">EEE</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Stall Size</label>
              <select 
                name="stallSize" 
                value={bookingData.stallSize}
                onChange={handleChange}
                required
              >
                <option value="small">Small (10x10)</option>
                <option value="medium">Medium (15x15)</option>
                <option value="large">Large (20x20)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Duration (Days)</label>
              <select 
                name="duration" 
                value={bookingData.duration}
                onChange={handleChange}
                required
              >
                <option value="1">1 Day</option>
                <option value="2">2 Days</option>
                <option value="3">3 Days</option>
                <option value="5">5 Days</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Preferred Location</label>
            <input
              type="text"
              name="preferredLocation"
              value={bookingData.preferredLocation}
              onChange={handleChange}
              placeholder="e.g., Near Main Entrance, Block A, etc."
            />
          </div>

          <div className="form-group">
            <label>Special Requirements</label>
            <textarea
              name="requirements"
              value={bookingData.requirements}
              onChange={handleChange}
              placeholder="Any special requirements or notes"
              rows="3"
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            <i className="fas fa-paper-plane"></i>
            Submit Request
          </button>
        </form>
      </div>

      <div className="success-animation">
        <div className="success-icon">
          <i className="fas fa-check-circle"></i>
        </div>
        <p>Booking request submitted successfully!</p>
      </div>
    </div>
  );
}

export default Booking;
