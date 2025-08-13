import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import '../styles/stall-details.css';

function StallDetails() {
  const { id } = useParams();
  const { stallTypes, getStallAvailableCapacity } = useEvents();
  
  // Find the stall with the matching ID
  const stall = stallTypes.find(stall => stall.id === id);
  
  if (!stall) {
    return (
      <div className="container">
        <div className="stall-not-found">
          <h2>Stall Not Found</h2>
          <p>The requested stall could not be found.</p>
          <Link to="/stalls" className="back-btn">Browse All Stalls</Link>
        </div>
      </div>
    );
  }

  // Get available capacity
  const availableCapacity = getStallAvailableCapacity(stall.id);
  const capacityPercentage = (availableCapacity / stall.capacity) * 100;

  return (
    <div className="container">
      <div className="stall-details-page">
        <div className="stall-details-header" style={{ background: stall.color }}>
          <i className={stall.icon}></i>
          <h1>{stall.name}</h1>
        </div>
        
        <div className="stall-details-content">
          <div className="stall-details-info">
            <div className="stall-info-section">
              <h2>Description</h2>
              <p>{stall.description}</p>
            </div>
            
            <div className="stall-info-section">
              <h2>Details</h2>
              <div className="stall-specs">
                <div className="stall-spec-item">
                  <span className="spec-label">Available Sizes:</span>
                  <div className="sizes-list">
                    {stall.sizes.map(size => (
                      <span key={size} className="size-badge">{size}</span>
                    ))}
                  </div>
                </div>
                <div className="stall-spec-item">
                  <span className="spec-label">Base Price:</span>
                  <span className="spec-value">₹{stall.basePrice}</span>
                </div>
                <div className="stall-spec-item">
                  <span className="spec-label">Status:</span>
                  <span className={`spec-value ${stall.available ? 'available' : 'unavailable'}`}>
                    {stall.available ? 'Available' : 'Currently Unavailable'}
                  </span>
                </div>
                
                <div className="stall-spec-item capacity-item">
                  <span className="spec-label">Capacity:</span>
                  <div className="capacity-details">
                    <div className="capacity-bar">
                      <div 
                        className="capacity-fill" 
                        style={{ 
                          width: `${capacityPercentage}%`,
                          backgroundColor: availableCapacity === 0 ? '#e53e3e' : 
                                          availableCapacity < stall.capacity / 3 ? '#ed8936' : '#48bb78'
                        }}
                      ></div>
                    </div>
                    <div className="capacity-info">
                      <p className="capacity-text">
                        <span className={availableCapacity === 0 ? 'no-capacity' : 'has-capacity'}>
                          {availableCapacity}/{stall.capacity}
                        </span> slots available
                      </p>
                      <p className="capacity-note">
                        <i className="fas fa-info-circle"></i>
                        Capacity only reduces when booking is approved by admin
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="stall-info-section">
              <h2>Features</h2>
              <ul className="features-list">
                {stall.features && stall.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    <i className="fas fa-check-circle"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {stall.available && (
              <div className="stall-booking-action">
                <Link to="/user/booking" className="book-btn">
                  <i className="fas fa-shopping-cart"></i>
                  Book This Stall
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StallDetails;
