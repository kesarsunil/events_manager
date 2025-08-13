import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import '../styles/home.css';

function Home() {
  const { events } = useEvents();
  const [latestEvents, setLatestEvents] = useState([]);
  const [halls] = useState([
    {
      id: 1,
      name: "K. S. Krishnan Auditorium",
      capacity: "500 seats",
      status: "Available",
      features: ["Stage lighting", "Sound system", "Air conditioning", "Projector"],
      price: "₹15000"
    },
    {
      id: 2,
      name: "Dr. V. Vasudevan Seminar Hall",
      capacity: "200 seats",
      status: "Available",
      features: ["Projector", "Audio system", "Air conditioning"],
      price: "₹8000"
    },
    {
      id: 3,
      name: "Admin Block Seminar Hall",
      capacity: "150 seats",
      status: "Available",
      features: ["Conference setup", "Projector", "Air conditioning"],
      price: "₹6000"
    },
    {
      id: 4,
      name: "Srinivasa Ramanujam Block Seminar Hall",
      capacity: "250 seats",
      status: "Available",
      features: ["Digital podium", "Sound system", "Air conditioning"],
      price: "₹10000"
    }
  ]);

  useEffect(() => {
    // Get the latest 5 events
    const sortedEvents = [...events].sort((a, b) => new Date(b.date) - new Date(a.date));
    setLatestEvents(sortedEvents.slice(0, 5));
  }, [events]);

  const availableStalls = [
    {
      id: 1,
      title: "Food Stalls",
      icon: "🍽️",
      availability: "12/20 slots available",
      link: "/user/stalls/food"
    },
    {
      id: 2,
      title: "Tech Booths",
      icon: "💻",
      availability: "8/15 slots available",
      link: "/user/stalls/tech"
    },
    {
      id: 3,
      title: "Craft Corner",
      icon: "🎨",
      availability: "15/25 slots available",
      link: "/user/stalls/craft"
    },
    {
      id: 4,
      title: "Game Station",
      icon: "🎮",
      availability: "10/20 slots available",
      link: "/user/stalls/game"
    }
  ];

  return (
    <div className="home-container">
      {/* Left Side */}
      <div className="left-side">
        <div className="event-booker-container">
          <h2>Event Booker</h2>
          <p>Book your spot in upcoming events</p>
          <Link to="/user/events" className="btn">
            Book Event
          </Link>
        </div>

        <div className="latest-events-container">
          <h3>Latest Events</h3>
          <div className="events-list">
            {latestEvents.map((event) => (
              <Link 
                key={event.id} 
                to="/user/events"
                className="event-item"
              >
                <div className="event-info">
                  <div className="event-header">
                    <h4>{event.title}</h4>
                    <span className="event-badge">{event.department?.toUpperCase()}</span>
                  </div>
                  <div className="event-description">
                    {event.description && (
                      <p>{event.description.substring(0, 100)}{event.description.length > 100 ? '...' : ''}</p>
                    )}
                  </div>
                  <div className="event-footer">
                    <div className="event-details">
                      <span className="event-date">
                        <i className="fas fa-calendar"></i>
                        {new Date(event.date).toLocaleDateString()}
                      </span>
                      <span className="event-location">
                        <i className="fas fa-map-marker-alt"></i>
                        {event.location || 'TBD'}
                      </span>
                      <span className="event-capacity">
                        <i className="fas fa-users"></i>
                        Capacity: {event.capacity || '15/15'}
                      </span>
                    </div>
                    <div className="event-actions">
                      <button className="view-details-btn">View Details</button>
                      <button className="register-btn">Register</button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Center */}
      <div className="center">
        <div className="event-market-title">
          <h1>EventMarket</h1>
          <p>Your One-Stop Solution for Event Management</p>
        </div>

        <div className="event-halls-section">
          <div className="section-header">
            <h2>Event Halls</h2>
            <p>Browse our premium event spaces</p>
          </div>
          
          <div className="halls-container">
            {halls.map((hall) => (
              <div key={hall.id} className="hall-card">
                <div className="hall-status" data-status={hall.status.toLowerCase()}>
                  {hall.status}
                </div>
                <div className="hall-content">
                  <h3>{hall.name}</h3>
                  <p className="hall-capacity">
                    <i className="fas fa-users"></i> {hall.capacity}
                  </p>
                  <p className="hall-price">
                    <i className="fas fa-tag"></i> {hall.price}
                  </p>
                  <div className="hall-features">
                    {hall.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        <i className="fas fa-check"></i> {feature}
                      </span>
                    ))}
                  </div>
                  <Link to="/event-halls" className="view-hall-btn">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="view-all-halls">
            <Link to="/event-halls" className="btn btn-primary">
              View All Halls
            </Link>
          </div>
        </div>

        <div className="dashboard-buttons">
          <Link to="/user/dashboard" className="dashboard-btn">
            <i className="fas fa-tachometer-alt"></i>
            Go to Dashboard
          </Link>
          <Link to="/contact" className="dashboard-btn">
            <i className="fas fa-envelope"></i>
            Contact Us
          </Link>
        </div>
      </div>

      {/* Right Side */}
      <div className="right-side">
        <div className="stall-booker-container">
          <h2>Stall Booker</h2>
          <p>Book a stall for your business</p>
          <Link to="/user/booking" className="btn">
            Book Stall
          </Link>
        </div>
        <div className="stall-names-container">
          <div className="stall-container-header">
            <h2>Available Stalls</h2>
            <p>Browse through our various stall types and choose the perfect space for your needs</p>
          </div>
          <div className="stall-list">
            {availableStalls.map((stall) => (
              <Link 
                key={stall.id} 
                to={stall.link}
                className="stall-card"
              >
                <div className="stall-content">
                  <div className="stall-icon-container">
                    <span className="stall-icon">{stall.icon}</span>
                    <span className="stall-title">{stall.title}</span>
                  </div>
                  <div className="stall-availability">
                    {stall.availability}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
