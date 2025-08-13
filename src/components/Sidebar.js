import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Sidebar({ isOpen, toggleSidebar }) {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={toggleSidebar}></div>
      <div className={`sidebar anime-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Departments</h3>
          <button className="close-sidebar" onClick={toggleSidebar}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="sidebar-menu">
          {/* Events Category */}
          <div className="sidebar-dept">
            <div 
              className="sidebar-item dept-header" 
              onClick={() => toggleCategory('events')}
            >
              <div className="dept-icon-wrapper">
                <i className="fas fa-calendar-alt"></i>
                <span>Events</span>
              </div>
              <i className={`fas fa-chevron-${expandedCategory === 'events' ? 'down' : 'right'}`}></i>
            </div>
            {expandedCategory === 'events' && (
              <div className="dept-submenu">
                <Link to="/user/department/ece" className="sidebar-subitem" onClick={toggleSidebar}>
                  <i className="fas fa-microchip"></i>
                  <span>ECE Events</span>
                </Link>
                <Link to="/user/department/cse" className="sidebar-subitem" onClick={toggleSidebar}>
                  <i className="fas fa-laptop-code"></i>
                  <span>CSE Events</span>
                </Link>
                <Link to="/user/department/eee" className="sidebar-subitem" onClick={toggleSidebar}>
                  <i className="fas fa-bolt"></i>
                  <span>EEE Events</span>
                </Link>
                <Link to="/user/department/it" className="sidebar-subitem" onClick={toggleSidebar}>
                  <i className="fas fa-server"></i>
                  <span>IT Events</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
