import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useEvents } from '../../context/EventContext';
import { Link } from 'react-router-dom';
import '../../styles/dashboard.css';

function UserDashboard() {
  const { user } = useAuth();
  const { events, getUserBookings, getDepartmentEvents } = useEvents();
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const userBookings = getUserBookings(user.id);

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'ece', name: 'ECE' },
    { id: 'cse', name: 'CSE' },
    { id: 'eee', name: 'EEE' },
    { id: 'it', name: 'IT' }
  ];

  useEffect(() => {
    if (selectedDepartment === 'all') {
      setFilteredEvents(events);
    } else {
      setFilteredEvents(getDepartmentEvents(selectedDepartment));
    }
  }, [selectedDepartment, events, getDepartmentEvents]);

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
  };

  const closeModal = () => {
    setSelectedBooking(null);
  };

  const handleViewEventDetails = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
    setShowEventModal(false);
  };

  // Helper function to safely get department name
  const getDepartmentDisplay = (department) => {
    return department ? department.toUpperCase() : 'N/A';
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-welcome">
        <h1>Welcome, {user.name}</h1>
        <Link to="/user/booking" className="request-stall-btn">
          <i className="fas fa-plus-circle"></i>
          Request a Stall
        </Link>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>My Bookings</h2>
          {userBookings.length > 0 ? (
            <div className="bookings-table">
              <div className="table-header">
                <div>Event Title</div>
                <div>Department</div>
                <div>Date</div>
                <div>Status</div>
                <div>Transaction ID</div>
                <div>Actions</div>
              </div>
              {userBookings.map(booking => (
                <div className="table-row" key={booking.requestId}>
                  <div data-label="Event Title">{booking.title || 'N/A'}</div>
                  <div data-label="Department">{getDepartmentDisplay(booking.department)}</div>
                  <div data-label="Date">{booking.date ? new Date(booking.date).toLocaleDateString() : 'N/A'}</div>
                  <div data-label="Status">
                    <span className={`status-badge ${booking.status || 'pending'}`}>
                      {booking.status || 'pending'}
                    </span>
                  </div>
                  <div data-label="Transaction ID">{booking.transactionId || 'N/A'}</div>
                  <div data-label="Actions">
                    <button 
                      className="btn-icon"
                      onClick={() => handleViewDetails(booking)}
                      title="View Details"
                    >
                      <i className="fas fa-eye"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-store"></i>
              <p>You don't have any stall bookings yet.</p>
              <Link to="/user/booking" className="btn btn-primary">
                Request a Stall
              </Link>
            </div>
          )}
        </div>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Booking Details</h3>
                <button className="close-btn" onClick={closeModal}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="modal-body">
                <div className="booking-detail-item">
                  <strong>Event:</strong> {selectedBooking.title || 'N/A'}
                </div>
                <div className="booking-detail-item">
                  <strong>Department:</strong> {getDepartmentDisplay(selectedBooking.department)}
                </div>
                <div className="booking-detail-item">
                  <strong>Date:</strong> {selectedBooking.date ? new Date(selectedBooking.date).toLocaleDateString() : 'N/A'}
                </div>
                <div className="booking-detail-item">
                  <strong>Status:</strong>
                  <span className={`status-badge ${selectedBooking.status || 'pending'}`}>
                    {selectedBooking.status || 'pending'}
                  </span>
                </div>
                <div className="booking-detail-item">
                  <strong>Transaction ID:</strong> {selectedBooking.transactionId || 'N/A'}
                </div>
                {selectedBooking.screenshot && (
                  <div className="booking-detail-item">
                    <strong>Payment Screenshot:</strong>
                    <div className="screenshot-preview">
                      <img src={selectedBooking.screenshot} alt="Payment screenshot" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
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
          <div className="dashboard-cards">
            {filteredEvents.length > 0 ? (
              filteredEvents.map(event => (
                <div key={event.id} className="dashboard-card">
                  {event.image && (
                    <div className="card-image">
                      <img src={event.image} alt={event.title} />
                    </div>
                  )}
                  <div className="card-header">
                    <h3>{event.title || 'Untitled Event'}</h3>
                    <span className="card-badge">{getDepartmentDisplay(event.department)}</span>
                  </div>
                  <div className="card-content">
                    <p><i className="fas fa-calendar"></i> {event.date ? new Date(event.date).toLocaleDateString() : 'Date TBD'}</p>
                    <p><i className="fas fa-map-marker-alt"></i> {event.location || 'Location TBD'}</p>
                    <p className="event-description">{event.description || 'No description available'}</p>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => handleViewEventDetails(event)} className="btn btn-secondary">
                      <i className="fas fa-eye"></i> View Details
                    </button>
                  </div>
                </div>
              ))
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
                      <span>Capacity: {selectedEvent.capacity || 'Not specified'}</span>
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
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard; 