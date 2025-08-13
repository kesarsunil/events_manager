import React, { useState } from 'react';
import { useEvents } from '../../context/EventContext';
import EventRegistrationForm from '../../components/EventRegistrationForm';
import '../../styles/manage-events.css';

function ManageEvents() {
  const { events, deleteEvent, getEventAvailableCapacity } = useEvents();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const filteredEvents = selectedDepartment === 'all' 
    ? events 
    : events.filter(event => event.department === selectedDepartment);

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(eventId);
    }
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
    <div className="manage-events-container">
      <div className="page-header">
        <h1>Manage Events</h1>
        <button 
          className="add-event-btn"
          onClick={() => setShowRegistrationForm(true)}
        >
          <i className="fas fa-plus"></i>
          Add New Event
        </button>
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

      {showRegistrationForm && (
        <div className="modal-overlay" onClick={() => setShowRegistrationForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button 
              className="close-modal"
              onClick={() => setShowRegistrationForm(false)}
            >
              <i className="fas fa-times"></i>
            </button>
            <EventRegistrationForm 
              onSuccess={() => setShowRegistrationForm(false)}
            />
          </div>
        </div>
      )}

      <div className="events-grid">
        {filteredEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-header">
              <h3>{event.title}</h3>
              <span className="department-badge">
                {event.department.toUpperCase()}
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
                <a 
                  href={event.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="registration-link"
                >
                  <i className="fas fa-external-link-alt"></i>
                  Registration Link
                </a>
              )}
            </div>
            <div className="event-actions">
              <button 
                className="delete-btn"
                onClick={() => handleDeleteEvent(event.id)}
              >
                <i className="fas fa-trash"></i>
                Delete Event
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="empty-state">
          <i className="fas fa-calendar-times"></i>
          <p>No events found</p>
          <button 
            className="add-event-btn"
            onClick={() => setShowRegistrationForm(true)}
          >
            <i className="fas fa-plus"></i>
            Add First Event
          </button>
        </div>
      )}
    </div>
  );
}

export default ManageEvents; 