import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/events.css';

function Events() {
  const { events, getEventAvailableCapacity, registerForEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState('');

  // Get current date for comparison
  const currentDate = new Date();

  // Filter events based on date and department
  const upcomingEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const matchesDepartment = selectedDepartment === 'all' || event.department === selectedDepartment;
    return eventDate > currentDate && matchesDepartment;
  });

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'ece', name: 'ECE' },
    { id: 'cse', name: 'CSE' },
    { id: 'eee', name: 'EEE' },
    { id: 'it', name: 'IT' }
  ];

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
    setRegistrationStatus('');
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
    setShowEventModal(false);
    setRegistrationStatus('');
  };

  // Helper function to safely get department name
  const getDepartmentDisplay = (department) => {
    return department ? department.toUpperCase() : 'N/A';
  };
  
  // Helper to get available capacity for display
  const getAvailableCapacityDisplay = (event) => {
    if (!event || !event.capacity) return 'Not specified';
    
    const available = event.availableCapacity !== undefined 
      ? event.availableCapacity 
      : getEventAvailableCapacity(event.id);
      
    return `${available}/${event.capacity}`;
  };
  
  // Handle event registration
  const handleRegister = (event = selectedEvent) => {
    if (!event) return;
    
    if (!user) {
      // Redirect to login page with state to return to events
      navigate('/login', { state: { from: '/events' } });
      return;
    }
    
    // Check if there's capacity available
    const availableCapacity = getEventAvailableCapacity(event.id);
    if (availableCapacity <= 0) {
      setRegistrationStatus('full');
      return;
    }
    
    // Register for the event
    const userData = {
      userId: user.id,
      name: user.name,
      email: user.email
    };
    
    registerForEvent(event.id, userData);
    
    // If there's a registration link, redirect to it
    if (event.registrationLink) {
      // First set success status so user can see it briefly
      setRegistrationStatus('success');
      
      // Then redirect after a short delay
      setTimeout(() => {
        window.open(event.registrationLink, '_blank');
        // Close the modal if it's open
        if (showEventModal) {
          closeEventModal();
        }
      }, 1000);
    } else {
      // Just show success message if no external registration link
      setRegistrationStatus('success');
    }
  };

  // Handle registration from the card
  const handleCardRegister = (event) => {
    setSelectedEvent(event);
    handleRegister(event);
  };

  const renderEventCard = (event) => (
    <div key={event.id} className="event-card">
      {event.image && (
        <div className="event-image">
          <img src={event.image} alt={event.title} />
        </div>
      )}
      <div className="event-content">
        <div className="event-header">
          <h3>{event.title}</h3>
          <span className="department-badge">{event.department.toUpperCase()}</span>
        </div>
        <div className="event-details">
          <p><i className="fas fa-calendar"></i> {new Date(event.date).toLocaleDateString()}</p>
          <p><i className="fas fa-map-marker-alt"></i> {event.location}</p>
          <p><i className="fas fa-clock"></i> {event.time}</p>
          <p className="event-description">{event.description}</p>
          {event.capacity && (
            <p><i className="fas fa-users"></i> Available Capacity: {getAvailableCapacityDisplay(event)}</p>
          )}
        </div>
        <div className="event-actions">
          <button onClick={() => handleViewEventDetails(event)} className="btn btn-secondary">
            <i className="fas fa-eye"></i> View Details
          </button>
          {getEventAvailableCapacity(event.id) > 0 && (
            <button 
              onClick={() => handleCardRegister(event)} 
              className="btn btn-primary"
            >
              <i className="fas fa-user-plus"></i> Register
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="events-page">
      <div className="events-header">
        <h1>Upcoming Events</h1>
        <div className="department-filter">
          {departments.map(dept => (
            <button
              key={dept.id}
              className={`filter-btn ${selectedDepartment === dept.id ? 'active' : ''}`}
              onClick={() => setSelectedDepartment(dept.id)}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      <div className="events-section">
        {upcomingEvents.length > 0 ? (
          <div className="events-grid">
            {upcomingEvents.map(event => renderEventCard(event))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="fas fa-calendar-times"></i>
            <p>No upcoming events in this department</p>
          </div>
        )}
      </div>

      {/* Event Details Modal */}
      {showEventModal && selectedEvent && (
        <div className="modal-overlay" onClick={closeEventModal}>
          <div className="event-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedEvent.title || 'Untitled Event'}</h2>
              <button className="close-modal" onClick={closeEventModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-content">
              <div className="event-info">
                <div className="info-row">
                  <i className="fas fa-building"></i>
                  <span>Department: {getDepartmentDisplay(selectedEvent.department)}</span>
                </div>
                <div className="info-row">
                  <i className="fas fa-calendar"></i>
                  <span>Date: {selectedEvent.date ? new Date(selectedEvent.date).toLocaleDateString() : 'Date TBD'}</span>
                </div>
                <div className="info-row">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Location: {selectedEvent.location || 'Location TBD'}</span>
                </div>
                <div className="info-row">
                  <i className="fas fa-clock"></i>
                  <span>Time: {selectedEvent.time || 'Time TBD'}</span>
                </div>
                <div className="info-row">
                  <i className="fas fa-users"></i>
                  <span>Available Capacity: {getAvailableCapacityDisplay(selectedEvent)}</span>
                </div>
                <div className="info-row description">
                  <i className="fas fa-info-circle"></i>
                  <span>Description: {selectedEvent.description || 'No description available'}</span>
                </div>
                {selectedEvent.registrationLink && (
                  <div className="info-row">
                    <i className="fas fa-link"></i>
                    <a href={selectedEvent.registrationLink} target="_blank" rel="noopener noreferrer">
                      Registration Link
                    </a>
                  </div>
                )}
              </div>
              
              <div className="modal-actions">
                {getEventAvailableCapacity(selectedEvent.id) > 0 ? (
                  <button 
                    className="register-btn"
                    onClick={() => handleRegister()}
                    disabled={registrationStatus === 'success'}
                  >
                    <i className="fas fa-user-plus"></i>
                    {selectedEvent.registrationLink ? 'Register & Redirect' : 'Register'}
                  </button>
                ) : (
                  <button className="register-btn disabled" disabled>
                    <i className="fas fa-ban"></i>
                    Registration Full
                  </button>
                )}
              </div>
              
              {registrationStatus === 'success' && (
                <div className="registration-success">
                  <i className="fas fa-check-circle"></i>
                  <p>
                    {selectedEvent.registrationLink 
                      ? 'Registration successful! Redirecting to the registration form...' 
                      : 'Registration successful! Thank you for registering.'}
                  </p>
                </div>
              )}
              
              {registrationStatus === 'full' && (
                <div className="registration-error">
                  <i className="fas fa-exclamation-circle"></i>
                  <p>Sorry, this event has reached its maximum capacity.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;
