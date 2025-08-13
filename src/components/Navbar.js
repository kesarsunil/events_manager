import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import AdminSidebar from './AdminSidebar';
import '../styles/navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';
  const basePath = isAdmin ? '/admin' : '/user';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <header className="header">
        <div className="nav-container">
          <div className="nav-left">
            <button className="sidebar-toggle" onClick={toggleSidebar}>
              <i className="fas fa-bars"></i>
            </button>
            <Link to={basePath} className="logo">
              EventMarket
            </Link>
          </div>
          <div className="nav-links">
            {isAdmin ? (
              // Admin Navigation
              <>
                <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>
                  Dashboard
                </Link>
                <Link to="/admin/bookings" className={location.pathname === '/admin/bookings' ? 'active' : ''}>
                  Bookings
                </Link>
                <Link to="/admin/manage-events" className={location.pathname.includes('/admin/events') || location.pathname.includes('/admin/manage-events') ? 'active' : ''}>
                  Events
                </Link>
                <Link to="/admin/stalls" className={location.pathname === '/admin/stalls' ? 'active' : ''}>
                  Stalls
                </Link>
                <Link to="/admin/event-halls" className={location.pathname === '/admin/event-halls' ? 'active' : ''}>
                  Event Halls
                </Link>
              </>
            ) : (
              // User Navigation
              <>
                <Link to="/user" className={location.pathname === '/user' ? 'active' : ''}>
                  Home
                </Link>
                <Link to="/user/events" className={location.pathname === '/user/events' ? 'active' : ''}>
                  Events
                </Link>
                <Link to="/user/stalls" className={location.pathname === '/user/stalls' ? 'active' : ''}>
                  Stalls
                </Link>
                <Link to="/user/booking" className={location.pathname === '/user/booking' ? 'active' : ''}>
                  Book Stall
                </Link>
                <Link to="/user/contact" className={location.pathname === '/user/contact' ? 'active' : ''}>
                  Contact
                </Link>
                <Link to="/event-halls" className={location.pathname === '/event-halls' ? 'active' : ''}>
                  Event Halls
                </Link>
              </>
            )}
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </header>
      {isAdmin ? 
        <AdminSidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} /> :
        <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      }
    </>
  );
};

export default Navbar;
