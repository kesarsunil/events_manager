import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

function AdminNavbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/admin" className="nav-logo">
          EventMarket Admin
        </Link>
        <div className="nav-links">
          <Link to="/admin" className="nav-link">Dashboard</Link>
          <Link to="/admin/manage-events" className="nav-link">Events</Link>
          <Link to="/admin/stalls" className="nav-link">Stalls</Link>
          <Link to="/admin/event-halls" className="nav-link">Event Halls</Link>
          <Link to="/admin/bookings" className="nav-link">Bookings</Link>
          <Link to="/" className="nav-link logout">Logout</Link>
        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar; 