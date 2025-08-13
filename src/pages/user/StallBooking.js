import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useEvents } from '../../context/EventContext';
import '../../styles/booking.css';

function StallBooking() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    addBookingRequest, 
    stallTypes, 
    getStallAvailableCapacity 
  } = useEvents();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    eventTitle: '',
    department: '',
    stallType: '',
    startDate: '',
    endDate: '',
    businessType: '',
    requirements: '',
    transactionId: '',
    screenshot: null
  });

  const [showPopup, setShowPopup] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploadError, setUploadError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Helper function to get stall information
  const getStallInfo = (stallId) => {
    const stall = stallTypes.find(s => s.id === stallId);
    if (!stall) return { name: 'Unknown', availableCapacity: 0, capacity: 0 };
    
    const availableCapacity = getStallAvailableCapacity(stallId);
    return {
      name: stall.name,
      availableCapacity,
      capacity: stall.capacity,
      basePrice: stall.basePrice,
      features: stall.features
    };
  };

  // Get available stall types with capacity information
  const availableStallTypes = stallTypes.filter(stall => stall.available);

  const validateFile = (file) => {
    // Check file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      return 'File size must be less than 5MB';
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      return 'Only JPG, JPEG, and PNG files are allowed';
    }

    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setUploadError('');

    if (file) {
      const error = validateFile(file);
      if (error) {
        setUploadError(error);
        e.target.value = ''; // Reset file input
        return;
      }

      try {
        // Create a new FileReader
        const reader = new FileReader();
        reader.onloadend = () => {
          // Store base64 data in formData
          setFormData(prevState => ({
            ...prevState,
            screenshot: reader.result
          }));
          setPreviewUrl(reader.result);
        };
        reader.onerror = () => {
          setUploadError('Error reading file');
        };
        // Read the file as Data URL (base64)
        reader.readAsDataURL(file);
      } catch (error) {
        setUploadError('Error uploading file');
        console.error('File upload error:', error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.screenshot) {
      setUploadError('Please upload a payment screenshot');
      return;
    }

    // Check if there's capacity available for the selected stall type
    const stallInfo = getStallInfo(formData.stallType);
    if (stallInfo.availableCapacity <= 0) {
      setUploadError('Sorry, this stall type is fully booked. Please select another stall type.');
      return;
    }

    try {
      // Create booking request
      const bookingRequest = {
        ...formData,
        userId: user.id,
        requestId: Date.now(),
        status: 'pending',
        date: new Date().toISOString()
      };

      // Add booking request
      addBookingRequest(bookingRequest);
      
      // Show success popup
      setShowPopup(true);
      
      // Reset form after 3 seconds and redirect to dashboard
      setTimeout(() => {
        setShowPopup(false);
        navigate('/user/dashboard');
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setUploadError('Error submitting form. Please try again.');
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-card">
        <div className="booking-header">
          <h2>Stall Booking Registration</h2>
          <p>Fill in the details to request your stall booking</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          {/* Personal Information Section */}
          <div className="form-section">
            <h3 className="section-title">Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="required">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="required">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="required">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {/* Event Details Section */}
          <div className="form-section">
            <h3 className="section-title">Event Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="eventTitle" className="required">Event Title</label>
                <input
                  type="text"
                  id="eventTitle"
                  name="eventTitle"
                  value={formData.eventTitle}
                  onChange={handleChange}
                  required
                  placeholder="Enter event title"
                />
              </div>

              <div className="form-group">
                <label htmlFor="department" className="required">Department</label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="ece">ECE</option>
                  <option value="cse">CSE</option>
                  <option value="eee">EEE</option>
                  <option value="it">IT</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stall Details Section */}
          <div className="form-section">
            <h3 className="section-title">Stall Details</h3>
            <div className="form-group">
              <label htmlFor="stallType" className="required">Stall Type</label>
              <select
                id="stallType"
                name="stallType"
                value={formData.stallType}
                onChange={handleChange}
                required
              >
                <option value="">Select a stall type</option>
                {availableStallTypes.map(stall => (
                  <option 
                    key={stall.id} 
                    value={stall.id}
                    disabled={getStallAvailableCapacity(stall.id) <= 0}
                  >
                    {stall.name} (Available: {getStallAvailableCapacity(stall.id)}/{stall.capacity})
                  </option>
                ))}
              </select>
            </div>

            {formData.stallType && (
              <div className="stall-info">
                <h4>Selected Stall Information</h4>
                <p className="base-price">Base Price: ₹{getStallInfo(formData.stallType).basePrice}</p>
                {getStallInfo(formData.stallType).features && (
                  <div className="stall-features">
                    <p>Features:</p>
                    <ul>
                      {getStallInfo(formData.stallType).features.map((feature, index) => (
                        <li key={index}><i className="fas fa-check"></i> {feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="capacity-info">
                  <p>
                    Available Capacity: 
                    <span className={getStallInfo(formData.stallType).availableCapacity <= 0 ? 'no-capacity' : 'has-capacity'}>
                      {getStallInfo(formData.stallType).availableCapacity}/{getStallInfo(formData.stallType).capacity}
                    </span>
                  </p>
                  <p className="capacity-note">
                    <i className="fas fa-info-circle"></i>
                    Capacity will only be reduced when your booking is approved by the admin
                  </p>
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="startDate" className="required">Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate" className="required">End Date</label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="businessType" className="required">Business Type</label>
              <input
                type="text"
                id="businessType"
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                required
                placeholder="Enter your business type"
              />
            </div>

            <div className="form-group">
              <label htmlFor="requirements">Special Requirements</label>
              <textarea
                id="requirements"
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows="3"
                placeholder="Describe any special requirements or arrangements needed"
              ></textarea>
            </div>
          </div>

          {/* Payment Section */}
          <div className="form-section">
            <h3 className="section-title">Payment Information</h3>
            <div className="payment-info">
              <p>Please make your payment to:</p>
              <ul>
                <li>Account Number: <strong>123456789012</strong></li>
                <li>IFSC Code: <strong>ABCD0001234</strong></li>
                <li>Account Name: <strong>EventMarket Stalls</strong></li>
              </ul>
              <p>Amount to be paid: <strong>₹{formData.stallType ? getStallInfo(formData.stallType).basePrice : '0'}</strong></p>
            </div>

            <div className="form-group">
              <label htmlFor="transactionId" className="required">Transaction ID</label>
              <input
                type="text"
                id="transactionId"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                required
                placeholder="Enter transaction ID"
              />
            </div>

            <div className="form-group">
              <label htmlFor="screenshot" className="required">Payment Screenshot</label>
              <div className="file-upload">
                <input
                  type="file"
                  id="screenshot"
                  name="screenshot"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <div className="file-upload-label">
                  <i className="fas fa-upload"></i>
                  <span>Choose a file or drag it here</span>
                </div>
              </div>
              {uploadError && <div className="upload-error">{uploadError}</div>}
              {previewUrl && (
                <div className="image-preview">
                  <img src={previewUrl} alt="Payment Screenshot" />
                </div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => navigate('/user/dashboard')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={getStallInfo(formData.stallType).availableCapacity <= 0}
            >
              Submit Booking Request
            </button>
          </div>
        </form>
      </div>

      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <i className="fas fa-check-circle"></i>
            <h3>Booking Request Submitted</h3>
            <p>Your stall booking request has been successfully submitted. The admin will review and approve it soon.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default StallBooking; 