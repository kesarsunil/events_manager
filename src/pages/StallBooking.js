import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/stallBooking.css';

function StallBooking() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    transactionId: '',
    paymentScreenshot: null
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      paymentScreenshot: e.target.files[0]
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Booking submitted:', formData);
    // Navigate to confirmation page or show success message
    alert('Booking request submitted successfully!');
    navigate('/user/dashboard');
  };

  return (
    <div className="booking-container">
      <div className="booking-form">
        <h1>Payment Information</h1>
        <p className="subtitle">Please make your payment to:</p>

        <div className="payment-details">
          <div className="detail-item">
            <span className="label">Account Number:</span>
            <span className="value">123456789012</span>
          </div>
          <div className="detail-item">
            <span className="label">IFSC Code:</span>
            <span className="value">ABCD0001234</span>
          </div>
          <div className="detail-item">
            <span className="label">Account Name:</span>
            <span className="value">EventMarket Stalls</span>
          </div>
          <div className="detail-item">
            <span className="label">Amount to be paid:</span>
            <span className="value">₹0</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="transactionId">
              Transaction ID <span className="required">*</span>
            </label>
            <input
              type="text"
              id="transactionId"
              name="transactionId"
              value={formData.transactionId}
              onChange={handleInputChange}
              placeholder="Enter transaction ID"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="paymentScreenshot">
              Payment Screenshot <span className="required">*</span>
            </label>
            <div className="file-upload">
              <input
                type="file"
                id="paymentScreenshot"
                name="paymentScreenshot"
                onChange={handleFileChange}
                accept="image/*"
                required
              />
              <div className="upload-button">
                <span>Choose a file or drag it here</span>
              </div>
            </div>
          </div>

          <div className="button-group">
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Booking Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StallBooking; 