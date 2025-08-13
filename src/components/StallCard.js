import React from 'react';
import { Link } from 'react-router-dom';

const StallCard = ({ 
  id, 
  title, 
  description, 
  price, 
  image, 
  size,
  amenities = [],
  isAvailable = true
}) => {
  return (
    <div className="stall-card animate-fade-in">
      <div className="stall-image">
        <img src={image} alt={title} />
        <span className="availability-badge">
          {isAvailable ? 'Available' : 'Booked'}
        </span>
      </div>
      
      <div className="stall-content">
        <h3 className="stall-title">{title}</h3>
        <p className="stall-description">{description}</p>
        
        <div className="price-tag">
          <i className="fas fa-tag"></i>
          <span>₹{price}/day</span>
        </div>
        
        <div className="stall-details">
          <div className="detail-item">
            <i className="fas fa-expand"></i>
            <span>{size}</span>
          </div>
          {amenities.map((amenity, index) => (
            <div key={index} className="detail-item">
              <i className="fas fa-check-circle"></i>
              <span>{amenity}</span>
            </div>
          ))}
        </div>
        
        <div className="stall-actions">
          <Link to={`/booking/${id}`} className="btn btn-primary">
            Book Now
          </Link>
          <Link to={`/stalls/${id}`} className="btn btn-secondary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

// Add PropTypes for type checking (optional but recommended)
StallCard.defaultProps = {
  id: '',
  title: '',
  description: '',
  price: '',
  image: '',
  size: '',
  amenities: [],
  isAvailable: true
};

export default StallCard;
