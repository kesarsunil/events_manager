import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Admin() {
  const [events, setEvents] = useState([]);
  const [stalls, setStalls] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddStall, setShowAddStall] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is admin
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/login');
    }
    // Load data
    loadData();
  }, [navigate]);

  const loadData = () => {
    // For demo - replace with actual API calls
    setEvents(JSON.parse(localStorage.getItem('events') || '[]'));
    setStalls(JSON.parse(localStorage.getItem('stalls') || '[]'));
    setBookings(JSON.parse(localStorage.getItem('bookings') || '[]'));
  };

  const handleAddEvent = (newEvent) => {
    const updatedEvents = [...events, { ...newEvent, id: Date.now() }];
    setEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    setShowAddEvent(false); // Close modal after adding
  };

  const handleAddStall = (newStall) => {
    const updatedStalls = [...stalls, { ...newStall, id: Date.now() }];
    setStalls(updatedStalls);
    localStorage.setItem('stalls', JSON.stringify(updatedStalls));
    setShowAddStall(false); // Close modal after adding
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>

      <div className="admin-content">
        <div className="admin-section">
          <h2>Events Management</h2>
          <button className="btn btn-primary" onClick={() => setShowAddEvent(true)}>
            Add New Event
          </button>
          <div className="admin-list">
            {events.map(event => (
              <div key={event.id} className="admin-item">
                <h3>{event.title}</h3>
                <p>{event.date}</p>
                <div className="admin-actions">
                  <button className="btn btn-small">Edit</button>
                  <button className="btn btn-small btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-section">
          <h2>Stalls Management</h2>
          <button className="btn btn-primary" onClick={() => setShowAddStall(true)}>
            Add New Stall
          </button>
          <div className="admin-list">
            {stalls.map(stall => (
              <div key={stall.id} className="admin-item">
                <h3>{stall.title}</h3>
                <p>₹{stall.price}/day</p>
                <div className="admin-actions">
                  <button className="btn btn-small">Edit</button>
                  <button className="btn btn-small btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Event Modal */}
        {showAddEvent && (
          <div className="modal">
            <div className="modal-content">
              <h2>Add New Event</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleAddEvent({
                  title: formData.get('title'),
                  date: formData.get('date'),
                  location: formData.get('location'),
                  description: formData.get('description')
                });
              }}>
                <div className="form-group">
                  <label>Event Title</label>
                  <input type="text" name="title" required />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" name="date" required />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input type="text" name="location" required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" required></textarea>
                </div>
                <div className="modal-actions">
                  <button type="submit" className="btn btn-primary">Add Event</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAddEvent(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Stall Modal */}
        {showAddStall && (
          <div className="modal">
            <div className="modal-content">
              <h2>Add New Stall</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                handleAddStall({
                  title: formData.get('title'),
                  price: formData.get('price'),
                  size: formData.get('size'),
                  description: formData.get('description')
                });
              }}>
                <div className="form-group">
                  <label>Stall Title</label>
                  <input type="text" name="title" required />
                </div>
                <div className="form-group">
                  <label>Price per Day</label>
                  <input type="number" name="price" required />
                </div>
                <div className="form-group">
                  <label>Size</label>
                  <input type="text" name="size" placeholder="e.g., 10x10 feet" required />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea name="description" required></textarea>
                </div>
                <div className="modal-actions">
                  <button type="submit" className="btn btn-primary">Add Stall</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowAddStall(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="admin-section">
          <h2>Booking Requests</h2>
          <div className="admin-list">
            {bookings.map(booking => (
              <div key={booking.id} className="admin-item">
                <h3>{booking.name}</h3>
                <p>{booking.stallType}</p>
                <p>{booking.date}</p>
                <div className="admin-actions">
                  <button className="btn btn-small btn-success">Approve</button>
                  <button className="btn btn-small btn-danger">Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin; 