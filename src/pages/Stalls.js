import React from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import '../styles/stalls.css';

function Stalls() {
  const { stallTypes, getStallAvailableCapacity } = useEvents();

  return (
    <div className="stalls-page">
      <div className="stalls-header">
        <h1>Available Stall Types</h1>
        <p className="header-description">
          Browse through our various stall types and choose the perfect space for your needs
        </p>
      </div>

      <div className="stalls-grid">
        {stallTypes.filter(stall => stall.available).map(stall => (
          <div key={stall.id} className="stall-card">
            <div className="stall-header" style={{ background: stall.color }}>
              <i className={stall.icon}></i>
              <h2>{stall.name}</h2>
            </div>
            <div className="stall-content">
              <p className="description">{stall.description}</p>
              
              <div className="stall-details">
                <div className="detail-item">
                  <h3>Available Sizes</h3>
                  <div className="sizes-list">
                    {stall.sizes.map(size => (
                      <span key={size} className="size-badge">{size}</span>
                    ))}
                  </div>
                </div>
                
                <div className="detail-item">
                  <h3>Base Price</h3>
                  <p className="price">₹{stall.basePrice}</p>
                </div>
                
                <div className="detail-item">
                  <h3>Availability</h3>
                  <div className="capacity-display">
                    <div className="capacity-bar">
                      <div 
                        className="capacity-fill" 
                        style={{ 
                          width: `${(getStallAvailableCapacity(stall.id) / stall.capacity) * 100}%`,
                          backgroundColor: getStallAvailableCapacity(stall.id) === 0 ? '#e53e3e' : 
                                          getStallAvailableCapacity(stall.id) < stall.capacity / 3 ? '#ed8936' : '#48bb78'
                        }}
                      ></div>
                    </div>
                    <p className="capacity-text">
                      <span className={getStallAvailableCapacity(stall.id) === 0 ? 'no-capacity' : 'has-capacity'}>
                        {getStallAvailableCapacity(stall.id)}/{stall.capacity}
                      </span> slots available
                    </p>
                    <p className="capacity-note">
                      <i className="fas fa-info-circle"></i>
                      Capacity only reduces when booking is approved
                    </p>
                  </div>
                </div>

                <div className="detail-item">
                  <h3>Features</h3>
                  <ul className="features-list">
                    {stall.features.map(feature => (
                      <li key={feature}>
                        <i className="fas fa-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link to="/user/booking" className="book-stall-btn">
                  <i className="fas fa-shopping-cart"></i>
                  Book This Stall
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stalls;
