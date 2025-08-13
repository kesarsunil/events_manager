import React, { useState } from 'react';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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

    try {
      // Here you would typically send the data to your server
      console.log('Form submitted:', formData);
      
      // Show success popup
      setShowPopup(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        stallType: '',
        startDate: '',
        endDate: '',
        businessType: '',
        requirements: '',
        transactionId: '',
        screenshot: null
      });
      setPreviewUrl(null);
      setUploadError('');
      
      // Hide popup after 3 seconds
      setTimeout(() => {
        setShowPopup(false);
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setUploadError('Error submitting form. Please try again.');
    }
  };

  return (
    <div className="form-container">
      {showPopup && (
        <div className="success-popup">
          <div className="popup-content">
            <i className="fas fa-check-circle"></i>
            <h3>Booking Successful!</h3>
            <p>Your stall booking request has been submitted successfully.</p>
          </div>
        </div>
      )}

      <h2>Stall Booking Registration</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3 className="form-section-title">Personal Information</h3>
          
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

        <div className="form-section">
          <h3 className="form-section-title">Booking Details</h3>
          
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
              <option value="premium">Premium Corner Stall</option>
              <option value="standard">Standard Stall</option>
              <option value="food">Food Court Stall</option>
              <option value="artisan">Artisan Corner</option>
            </select>
          </div>

          <div className="date-inputs">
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
              placeholder="e.g., Food, Crafts, Retail"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="requirements">Special Requirements</label>
            <textarea
              id="requirements"
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Any special requirements or notes"
              rows="4"
            />
          </div>
        </div>

        <div className="form-section">
          <h3 className="form-section-title">Payment Information</h3>
          
          <div className="form-group">
            <label htmlFor="transactionId" className="required">Transaction ID</label>
            <input
              type="text"
              id="transactionId"
              name="transactionId"
              value={formData.transactionId}
              onChange={handleChange}
              required
              placeholder="Enter your payment transaction ID"
            />
            <small className="form-hint">Please enter the transaction ID from your payment receipt</small>
          </div>

          <div className="form-group">
            <label htmlFor="screenshot" className="required">Payment Screenshot</label>
            <div className="file-upload-container">
              <input
                type="file"
                id="screenshot"
                name="screenshot"
                onChange={handleFileChange}
                accept="image/png,image/jpeg,image/jpg"
                required
                className="file-input"
              />
              <label htmlFor="screenshot" className="file-upload-label">
                <i className="fas fa-cloud-upload-alt"></i>
                {formData.screenshot ? 'Change Screenshot' : 'Upload Screenshot'}
              </label>
            </div>
            {uploadError && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i>
                {uploadError}
              </div>
            )}
            {previewUrl && (
              <div className="image-preview">
                <img src={previewUrl} alt="Payment screenshot preview" />
                <small>Preview of uploaded screenshot</small>
              </div>
            )}
            <small className="form-hint">Upload a clear screenshot of your payment receipt (JPG, JPEG, or PNG, max 5MB)</small>
          </div>
        </div>

        <button type="submit" className="btn">
          Submit Booking
        </button>
      </form>
    </div>
  );
}

export default BookingForm;
