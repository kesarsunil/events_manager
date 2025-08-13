import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ 
  id, 
  title, 
  date, 
  location, 
  image 
}) => {
  return (
    <div className="event-card animate-fade-in">
      <div className="event-image">
        {image && <img src={image} alt={title} />}
      </div>
      <div className="event-content">
        <h3 className="event-title">{title}</h3>
        <p className="event-date">{date}</p>
        <p className="event-location">{location}</p>
        <Link to={`/events/${id}`} className="view-details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
