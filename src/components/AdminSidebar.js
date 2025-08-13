import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function AdminSidebar({ isOpen, toggleSidebar }) {
  const [expandedDept, setExpandedDept] = useState(null);

  const toggleDept = (dept) => {
    setExpandedDept(expandedDept === dept ? null : dept);
  };

  // Listen for browser back/forward button and close sidebar
  useEffect(() => {
    const handleLocationChange = () => {
      if (isOpen) {
        toggleSidebar();
      }
    };

    // Listen for popstate (back/forward button)
    window.addEventListener('popstate', handleLocationChange);

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, [isOpen, toggleSidebar]);

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={toggleSidebar}></div>
      <div className={`sidebar anime-sidebar ${isOpen ? 'open' : ''}`} id="admin-sidebar-no-header">
        <div className="sidebar-content">
          <div className="sidebar-menu">
            {/* Events link */}
            <Link to="/admin/manage-events" className="sidebar-item">
              <i className="fas fa-calendar-alt"></i>
              <span>Events</span>
            </Link>
            
            <Link to="/admin/event-halls" className="sidebar-item">
              <i className="fas fa-building"></i>
              <span>Event Halls</span>
            </Link>
            
            {/* ECE Department */}
            <div className="sidebar-dept">
              <div 
                className="sidebar-item dept-header" 
                onClick={() => toggleDept('ece')}
              >
                <div className="dept-icon-wrapper">
                  <i className="fas fa-microchip"></i>
                  <span>ECE DEPT</span>
                </div>
                <i className={`fas fa-chevron-${expandedDept === 'ece' ? 'down' : 'right'}`}></i>
              </div>
              {expandedDept === 'ece' && (
                <div className="dept-submenu">
                  <Link to="/admin/ece/events" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-calendar-alt"></i>
                    <span>Manage Events</span>
                  </Link>
                  <Link to="/admin/ece/add-event" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-plus-circle"></i>
                    <span>Add Event</span>
                  </Link>
                </div>
              )}
            </div>
            
            {/* EEE Department */}
            <div className="sidebar-dept">
              <div 
                className="sidebar-item dept-header" 
                onClick={() => toggleDept('eee')}
              >
                <div className="dept-icon-wrapper">
                  <i className="fas fa-bolt"></i>
                  <span>EEE DEPT</span>
                </div>
                <i className={`fas fa-chevron-${expandedDept === 'eee' ? 'down' : 'right'}`}></i>
              </div>
              {expandedDept === 'eee' && (
                <div className="dept-submenu">
                  <Link to="/admin/eee/events" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-calendar-alt"></i>
                    <span>Manage Events</span>
                  </Link>
                  <Link to="/admin/eee/add-event" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-plus-circle"></i>
                    <span>Add Event</span>
                  </Link>
                </div>
              )}
            </div>
            
            {/* IT Department */}
            <div className="sidebar-dept">
              <div 
                className="sidebar-item dept-header" 
                onClick={() => toggleDept('it')}
              >
                <div className="dept-icon-wrapper">
                  <i className="fas fa-server"></i>
                  <span>IT DEPT</span>
                </div>
                <i className={`fas fa-chevron-${expandedDept === 'it' ? 'down' : 'right'}`}></i>
              </div>
              {expandedDept === 'it' && (
                <div className="dept-submenu">
                  <Link to="/admin/it/events" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-calendar-alt"></i>
                    <span>Manage Events</span>
                  </Link>
                  <Link to="/admin/it/add-event" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-plus-circle"></i>
                    <span>Add Event</span>
                  </Link>
                </div>
              )}
            </div>
            
            {/* CSE Department */}
            <div className="sidebar-dept">
              <div 
                className="sidebar-item dept-header" 
                onClick={() => toggleDept('cse')}
              >
                <div className="dept-icon-wrapper">
                  <i className="fas fa-laptop-code"></i>
                  <span>CSE DEPT</span>
                </div>
                <i className={`fas fa-chevron-${expandedDept === 'cse' ? 'down' : 'right'}`}></i>
              </div>
              {expandedDept === 'cse' && (
                <div className="dept-submenu">
                  <Link to="/admin/cse/events" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-calendar-alt"></i>
                    <span>Manage Events</span>
                  </Link>
                  <Link to="/admin/cse/add-event" className="sidebar-subitem" onClick={toggleSidebar}>
                    <i className="fas fa-plus-circle"></i>
                    <span>Add Event</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Close button for mobile */}
            <button className="sidebar-close-button" onClick={toggleSidebar}>
              <i className="fas fa-times"></i> Close Menu
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminSidebar; 