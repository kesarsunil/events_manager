import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { EventContext } from '../context/EventContext';

function Department() {
  const { deptId } = useParams();
  const { getEventsByDepartment } = useContext(EventContext);
  
  // Get events for this department
  const departmentEvents = getEventsByDepartment(deptId);
  
  // Map department IDs to full names
  const departmentNames = {
    ece: 'Electronics and Communication Engineering',
    cse: 'Computer Science and Engineering',
    eee: 'Electrical and Electronics Engineering',
    it: 'Information Technology'
  };
  
  const departmentName = departmentNames[deptId] || 'Department';
  
  return (
    <div className="container anime-container">
      <div className="department-page">
        <div className="department-header">
          <h1 className="department-title">{departmentName}</h1>
          <div className="department-icon">
            {deptId === 'ece' && <i className="fas fa-microchip"></i>}
            {deptId === 'cse' && <i className="fas fa-laptop-code"></i>}
            {deptId === 'eee' && <i className="fas fa-bolt"></i>}
            {deptId === 'it' && <i className="fas fa-server"></i>}
          </div>
        </div>
        
        <div className="department-content">
          <div className="department-info">
            <h2>About {departmentName}</h2>
            <p>
              This department offers various events and exhibitions. 
              Browse through the available events below and register for the ones that interest you.
            </p>
          </div>
          
          <div className="department-events">
            <h2>Upcoming Events</h2>
            
            {departmentEvents.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-calendar-times"></i>
                <p>No events scheduled for this department yet.</p>
              </div>
            ) : (
              <div className="events-grid">
                {departmentEvents.map(event => (
                  <div key={event.id} className="event-card anime-card">
                    <div className="event-image">
                      {event.image ? (
                        <img src={event.image} alt={event.title} />
                      ) : (
                        <div className="placeholder-image">
                          <i className="fas fa-calendar-alt"></i>
                        </div>
                      )}
                    </div>
                    
                    <div className="event-content">
                      <h3 className="event-title">{event.title}</h3>
                      <div className="event-details">
                        <div className="event-detail">
                          <i className="fas fa-calendar"></i>
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="event-detail">
                          <i className="fas fa-map-marker-alt"></i>
                          <span>{event.location}</span>
                        </div>
                      </div>
                      <p className="event-description">{event.description.substring(0, 100)}...</p>
                      
                      {event.registrationLink && (
                        <a href={event.registrationLink} className="btn anime-btn" target="_blank" rel="noopener noreferrer">
                          Register Now
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Department; 