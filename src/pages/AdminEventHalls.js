import React, { useState, useEffect } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import '../styles/adminEventHalls.css';

function AdminEventHalls() {
  const [halls, setHalls] = useState([
    {
      id: 1,
      name: "K. S. Krishnan Auditorium",
      capacity: "500 seats",
      status: "Available",
      features: ["Stage lighting", "Sound system", "Air conditioning", "Projector"],
      price: "₹15000",
      currentBooking: null
    },
    {
      id: 2,
      name: "Dr. V. Vasudevan Seminar Hall",
      capacity: "200 seats",
      status: "Available",
      features: ["Projector", "Audio system", "Air conditioning"],
      price: "₹8000",
      currentBooking: null
    },
    {
      id: 3,
      name: "Admin Block Seminar Hall",
      capacity: "150 seats",
      status: "Available",
      features: ["Conference setup", "Projector", "Air conditioning"],
      price: "₹6000",
      currentBooking: null
    },
    {
      id: 4,
      name: "Srinivasa Ramanujam Block Seminar Hall",
      capacity: "250 seats",
      status: "Available",
      features: ["Digital podium", "Sound system", "Air conditioning"],
      price: "₹10000",
      currentBooking: null
    },
    {
      id: 5,
      name: "Dr. A. P. J. Abdul Kalam Block Seminar Hall",
      capacity: "300 seats",
      status: "Available",
      features: ["Interactive display", "Sound system", "Air conditioning"],
      price: "₹12000",
      currentBooking: null
    },
    {
      id: 6,
      name: "Dr. S. Radha Krishnan Senate Hall",
      capacity: "400 seats",
      status: "Available",
      features: ["Conference system", "Video walls", "Air conditioning"],
      price: "₹20000",
      currentBooking: null
    }
  ]);

  // Load initial data from localStorage
  useEffect(() => {
    const storedHalls = localStorage.getItem('eventHalls');
    if (storedHalls) {
      setHalls(JSON.parse(storedHalls));
    }
  }, []);

  // Listen for changes in localStorage from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'eventHalls') {
        const updatedHalls = JSON.parse(e.newValue);
        setHalls(updatedHalls);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleApproveBooking = (hallId) => {
    const updatedHalls = halls.map(hall => 
      hall.id === hallId 
        ? { 
            ...hall, 
            status: "Booked",
            currentBooking: {
              ...hall.currentBooking,
              approvedAt: new Date().toISOString()
            }
          }
        : hall
    );
    setHalls(updatedHalls);
    localStorage.setItem('eventHalls', JSON.stringify(updatedHalls));
    alert('Booking approved successfully!');
  };

  const handleRejectBooking = (hallId) => {
    const updatedHalls = halls.map(hall => 
      hall.id === hallId 
        ? { 
            ...hall, 
            status: "Available", 
            currentBooking: null 
          }
        : hall
    );
    setHalls(updatedHalls);
    localStorage.setItem('eventHalls', JSON.stringify(updatedHalls));
    alert('Booking rejected. Hall is now available.');
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'available':
        return '#28a745';
      case 'pending':
        return '#ffc107';
      case 'booked':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  return (
    <div>
      <AdminNavbar />
      <div className="admin-event-halls-container">
        <div className="admin-event-halls-header">
          <h1>Event Halls Management</h1>
          <p>Manage bookings and hall availability</p>
        </div>

        <div className="admin-halls-grid">
          {halls.map((hall) => (
            <div key={hall.id} className="admin-hall-card">
              <div 
                className="hall-status" 
                data-status={hall.status.toLowerCase()}
                style={{ backgroundColor: `${getStatusColor(hall.status)}20`, color: getStatusColor(hall.status) }}
              >
                {hall.status}
              </div>
              <div className="hall-content">
                <h3>{hall.name}</h3>
                <p className="hall-capacity">{hall.capacity}</p>
                <p className="hall-price">{hall.price}</p>
                
                {hall.currentBooking && (
                  <div className="booking-details">
                    <h4>Current Booking</h4>
                    <p>Name: {hall.currentBooking.name}</p>
                    <p>Email: {hall.currentBooking.email}</p>
                    <p>Phone: {hall.currentBooking.phone}</p>
                    <p>Event Date: {new Date(hall.currentBooking.date).toLocaleDateString()}</p>
                    <p>Purpose: {hall.currentBooking.purpose}</p>
                    <p>Transaction ID: {hall.currentBooking.transactionId}</p>
                    <p>Booking Date: {new Date(hall.currentBooking.bookingDate).toLocaleString()}</p>
                    {hall.currentBooking.approvedAt && (
                      <p>Approved At: {new Date(hall.currentBooking.approvedAt).toLocaleString()}</p>
                    )}
                    
                    {hall.status === "Pending" && (
                      <div className="admin-actions">
                        <button 
                          className="approve-btn"
                          onClick={() => handleApproveBooking(hall.id)}
                        >
                          Approve
                        </button>
                        <button 
                          className="reject-btn"
                          onClick={() => handleRejectBooking(hall.id)}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="hall-features">
                  {hall.features.map((feature, index) => (
                    <span key={index} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminEventHalls; 