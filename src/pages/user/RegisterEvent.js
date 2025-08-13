import React, { useState } from 'react';
import { useEvents } from '../../context/EventContext';
import { useAuth } from '../../context/AuthContext';
import '../../styles/register-event.css';

function RegisterEvent() {
  const { events, registerForEvent, getEventAvailableCapacity } = useEvents();
  const { user } = useAuth();
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [registrationStatus, setRegistrationStatus] = useState('');

  const filteredEvents = selectedDepartment === 'all'
    ? events
    : events.filter(event => event.department === selectedDepartment);

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
    setRegistrationStatus('');
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
    setShowEventModal(false);
    setRegistrationStatus('');
  };

  const handleDirectRegister = (event) => {
    setSelectedEvent(event);
    
    // Check if there's capacity available
    const availableCapacity = getEventAvailableCapacity(event.id);
    if (availableCapacity <= 0) {
      return; // Button should be disabled anyway
    }
    
    // Register for the event
    const userData = {
      userId: user?.id,
      name: user?.name,
      email: user?.email
    };
    
    registerForEvent(event.id, userData);
    
    // If there's a registration link, redirect to it
    if (event.registrationLink) {
      setTimeout(() => {
        window.open(event.registrationLink, '_blank');
      }, 500);
    }
  };

  const handleRegister = (e) => {
    if (e) e.preventDefault();
    
    // Check if there's capacity available
    const availableCapacity = getEventAvailableCapacity(selectedEvent.id);
    if (availableCapacity <= 0) {
      setRegistrationStatus('full');
      return;
    }
    
    // Register for the event
    const userData = {
      userId: user?.id,
      name: user?.name,
      email: user?.email
    };
    
    registerForEvent(selectedEvent.id, userData);
    
    // If there's a registration link, redirect to it
    if (selectedEvent.registrationLink) {
      // First set success status so user can see it briefly
      setRegistrationStatus('success');
      
      // Then redirect after a short delay
      setTimeout(() => {
        window.open(selectedEvent.registrationLink, '_blank');
        closeEventModal();
      }, 1000);
    } else {
      // Just show success message if no external registration link
      setRegistrationStatus('success');
      
      // Close modal after success if no registration link
      setTimeout(() => {
        closeEventModal();
      }, 2000);
    }
  };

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

  return (
    <div className="register-event-container">
      <div className="page-header">
        <h1>Upcoming Events</h1>
      </div>

      <div className="department-filter">
        <button 
          className={`filter-btn ${selectedDepartment === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedDepartment('all')}
        >
          All Departments
        </button>
        <button 
          className={`filter-btn ${selectedDepartment === 'ece' ? 'active' : ''}`}
          onClick={() => setSelectedDepartment('ece')}
        >
          ECE
        </button>
        <button 
          className={`filter-btn ${selectedDepartment === 'cse' ? 'active' : ''}`}
          onClick={() => setSelectedDepartment('cse')}
        >
          CSE
        </button>
        <button 
          className={`filter-btn ${selectedDepartment === 'eee' ? 'active' : ''}`}
          onClick={() => setSelectedDepartment('eee')}
        >
          EEE
        </button>
        <button 
          className={`filter-btn ${selectedDepartment === 'it' ? 'active' : ''}`}
          onClick={() => setSelectedDepartment('it')}
        >
          IT
        </button>
      </div>

      <div className="events-grid">
        {filteredEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header">
              <h3>{event.title}</h3>
              <span className="department-badge">
                {getDepartmentDisplay(event.department)}
              </span>
            </div>
            <div className="event-details">
              <p>
                <i className="fas fa-calendar"></i>
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i>
                {event.location}
              </p>
              <p className="event-description">{event.description}</p>
              {event.capacity && (
                <p>
                  <i className="fas fa-users"></i>
                  Available Capacity: {getAvailableCapacityDisplay(event)}
                </p>
              )}
              {event.registrationLink && (
                <p className="registration-link-info">
                  <i className="fas fa-link"></i>
                  External registration required
                </p>
              )}
              <div className="event-actions">
                <button 
                  className="view-details-btn"
                  onClick={() => openEventModal(event)}
                >
                  <i className="fas fa-eye"></i>
                  View Details
                </button>
                <button 
                  className="register-btn"
                  onClick={() => handleDirectRegister(event)}
                  disabled={getEventAvailableCapacity(event.id) <= 0}
                >
                  <i className="fas fa-user-plus"></i>
                  {event.registrationLink ? 'Register & Continue' : 'Register'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Event Details and Registration Modal */}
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
              </div>

              {getEventAvailableCapacity(selectedEvent.id) > 0 ? (
                <div className="registration-form">
                  <h3>Event Registration</h3>
                  <form onSubmit={handleRegister}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        value={user?.name || ''} 
                        readOnly 
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input 
                        type="email" 
                        value={user?.email || ''} 
                        readOnly 
                      />
                    </div>
                    <div className="form-group">
                      <label>Event</label>
                      <input 
                        type="text" 
                        value={selectedEvent.title} 
                        readOnly 
                      />
                    </div>
                    <div className="form-group">
                      <label>Department</label>
                      <input 
                        type="text" 
                        value={getDepartmentDisplay(selectedEvent.department)} 
                        readOnly 
                      />
                    </div>
                    <div className="form-group">
                      <label>Date</label>
                      <input 
                        type="text" 
                        value={new Date(selectedEvent.date).toLocaleDateString()} 
                        readOnly 
                      />
                    </div>
                    <button type="submit" className="register-btn">
                      <i className="fas fa-check-circle"></i>
                      {selectedEvent.registrationLink 
                        ? 'Confirm Registration & Continue' 
                        : 'Confirm Registration'}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="registration-full">
                  <i className="fas fa-exclamation-circle"></i>
                  <p>This event has reached its maximum capacity. Registration is closed.</p>
                </div>
              )}

              {registrationStatus === 'success' && (
                <div className="registration-success">
                  <i className="fas fa-check-circle"></i>
                  <p>
                    {selectedEvent.registrationLink 
                      ? 'Registration successful! Redirecting to the external registration form...' 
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

      {filteredEvents.length === 0 && (
        <div className="empty-state">
          <i className="fas fa-calendar-times"></i>
          <p>No events found</p>
        </div>
      )}
    </div>
  );
}

export default RegisterEvent; 