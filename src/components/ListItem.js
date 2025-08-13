import React from 'react';

const ListItem = ({ image, title, description, price, date, onBook, onDetails }) => {
  return (
    <div className="list-item">
      <img src={image} alt={title} className="list-item-image" />
      <div className="list-item-content">
        <h3 className="list-item-title">{title}</h3>
        <p className="list-item-details">{description}</p>
        <div className="list-item-meta">
          <span className="list-item-price">₹{price}</span>
          <span className="list-item-date">
            <i className="far fa-calendar"></i>
            {date}
          </span>
        </div>
        <div className="list-item-actions">
          <button className="list-item-button primary" onClick={onBook}>
            Book Now
          </button>
          <button className="list-item-button secondary" onClick={onDetails}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListItem; 