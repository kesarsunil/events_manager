import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useEvents } from '../../context/EventContext';
import AdminSidebar from '../../components/AdminSidebar';
import '../../styles/admin-dashboard.css';

function AdminDashboard() {
  const { user } = useAuth();
  const { bookingRequests, updateBookingStatus, events, getDepartmentEvents } = useEvents();
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [filteredEvents, setFilteredEvents] = useState([]);

  // Helper function to safely get department name
  const getDepartmentDisplay = (department) => {
    return department ? department.toUpperCase() : 'N/A';
  };

  // Department data
  const departments = [
    { id: 'all', name: 'All Departments', color: '#4361ee', stallsCount: events.length },
    { id: 'ece', name: 'ECE', color: '#4361ee', stallsCount: events.filter(e => e?.department === 'ece').length },
    { id: 'cse', name: 'CSE', color: '#3a0ca3', stallsCount: events.filter(e => e?.department === 'cse').length },
    { id: 'eee', name: 'EEE', color: '#7209b7', stallsCount: events.filter(e => e?.department === 'eee').length },
    { id: 'it', name: 'IT', color: '#f72585', stallsCount: events.filter(e => e?.department === 'it').length }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedDepartment === 'all') {
      setFilteredEvents(events);
    } else {
      setFilteredEvents(getDepartmentEvents(selectedDepartment));
    }
  }, [selectedDepartment, events, getDepartmentEvents]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleStatusUpdate = (requestId, status) => {
    updateBookingStatus(requestId, status);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const pendingRequests = bookingRequests.filter(request => request.status === 'pending');

  return (
    <div className="admin-dashboard">
      <AdminSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            <i className="fas fa-bars"></i>
          </button>
          <h1>Welcome, {user?.name || 'Admin'}</h1>
        </div>

        {/* Department Filter */}
        <div className="department-filter">
          <h3>Filter by Department</h3>
          <div className="filter-buttons">
            {departments.map(dept => (
              <button
                key={dept.id}
                className={`filter-btn ${selectedDepartment === dept.id ? 'active' : ''}`}
                onClick={() => setSelectedDepartment(dept.id)}
                style={{'--accent-color': dept.color}}
              >
                {dept.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-grid">
          {departments.filter(dept => dept.id !== 'all').map(dept => (
            <div className="stat-card" key={dept.id} style={{'--accent-color': dept.color}}>
              <div className="stat-icon">
                <i className={`fas fa-${
                  dept.id === 'ece' ? 'microchip' : 
                  dept.id === 'cse' ? 'laptop-code' : 
                  dept.id === 'eee' ? 'bolt' : 'server'
                }`}></i>
              </div>
              <div className="stat-info">
                <h3>{dept.name}</h3>
                <p>{dept.stallsCount} Events</p>
              </div>
              <div className="stat-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{
                      width: `${(dept.stallsCount / Math.max(...departments.map(d => d.stallsCount))) * 100}%`
                    }}
                  ></div>
                </div>
                <span>{dept.stallsCount} Total Events</span>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Requests Table */}
        <div className="bookings-section">
          <h2>Recent Booking Requests</h2>
          {pendingRequests.length > 0 ? (
            <div className="bookings-table">
              <div className="table-header">
                <div>Event Title</div>
                <div>Department</div>
                <div>Requestor</div>
                <div>Date</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
              {pendingRequests.map(request => (
                <div className="table-row" key={request.requestId}>
                  <div>{request.title || 'N/A'}</div>
                  <div>{getDepartmentDisplay(request.department)}</div>
                  <div>
                    <div>{request.userName || 'N/A'}</div>
                    <div className="email-text">{request.userEmail || 'N/A'}</div>
                  </div>
                  <div>{request.date ? new Date(request.date).toLocaleDateString() : 'N/A'}</div>
                  <div>
                    <span className={`status-badge ${request.status || 'pending'}`}>
                      {request.status || 'pending'}
                    </span>
                  </div>
                  <div className="row-actions">
                    <button 
                      className="btn-approve"
                      onClick={() => handleStatusUpdate(request.requestId, 'approved')}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn-reject"
                      onClick={() => handleStatusUpdate(request.requestId, 'rejected')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <p>No pending booking requests</p>
            </div>
          )}
        </div>

        {/* Events List */}
        <div className="department-events-section">
          <h2>Department Events</h2>
          
          <div className="department-filters">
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

          <div className="events-list-container">
            {filteredEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-header">
                  <h3>{event.title}</h3>
                  <span className="department-badge">{getDepartmentDisplay(event.department)}</span>
                </div>
                
                <div className="event-info">
                  <div className="event-details">
                    <div className="detail-item">
                      <i className="fas fa-calendar"></i>
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>{event.location || 'TBD'}</span>
                    </div>
                    {event.capacity && (
                      <div className="detail-item">
                        <i className="fas fa-users"></i>
                        <span>Capacity: {event.capacity}</span>
                      </div>
                    )}
                  </div>
                  
                  {event.description && (
                    <p className="event-description">{event.description}</p>
                  )}

                  <div className="event-actions">
                    <Link to={`/admin/events/${event.id}`} className="view-details-btn">
                      <i className="fas fa-eye"></i> View Details
                    </Link>
                    <button className="register-btn">
                      <i className="fas fa-edit"></i> Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <Link to="/admin/manage-events" className="action-button">
            <i className="fas fa-calendar-plus"></i>
            Manage Events
          </Link>
          <Link to="/admin/stalls" className="action-button">
            <i className="fas fa-store"></i>
            Manage Stalls
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard; 