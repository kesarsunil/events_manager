import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';
import '../styles/event-form.css';

function EventForm({ isAdmin }) {
  const { deptId } = useParams();
  const { addEvent, addBookingRequest } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    department: deptId || 'it',
    image: '',
    registrationLink: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isAdmin) {
      const newEvent = {
        ...eventData,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      addEvent(newEvent);
    } else {
      const bookingRequest = {
        ...eventData,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        createdAt: new Date().toISOString()
      };
      addBookingRequest(bookingRequest);
    }
    
    // Show success animation
    document.querySelector('.success-animation').classList.add('show');
    
    // Redirect after a delay
    setTimeout(() => {
      if (isAdmin) {
        navigate(`/admin/${eventData.department}/events`);
      } else {
        navigate('/user/dashboard');
      }
    }, 2000);
  };

  return (
    <div className="add-event-container anime-container">
      <div className="page-header">
        <h2>{isAdmin ? 'Add New Event' : 'Register for Event'}</h2>
        <p>{isAdmin ? `Create a new event for the ${eventData.department.toUpperCase()} department` : 'Register for an upcoming event'}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="anime-form">
        <div className="form-group">
          <label>Event Title</label>
          <input 
            type="text" 
            name="title" 
            value={eventData.title} 
            onChange={handleChange} 
            required 
            className="anime-input"
            placeholder="Enter event title"
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input 
              type="date" 
              name="date" 
              value={eventData.date} 
              onChange={handleChange} 
              required 
              className="anime-input"
            />
          </div>
          
          <div className="form-group">
            <label>Department</label>
            <select 
              name="department" 
              value={eventData.department} 
              onChange={handleChange} 
              required 
              className="anime-input"
            >
              <option value="ece">ECE</option>
              <option value="cse">CSE</option>
              <option value="eee">EEE</option>
              <option value="it">IT</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Location</label>
          <input 
            type="text" 
            name="location" 
            value={eventData.location} 
            onChange={handleChange} 
            required 
            className="anime-input"
            placeholder="Enter event location"
          />
        </div>
        
        {isAdmin && (
          <>
            <div className="form-group">
              <label>Image URL</label>
              <input 
                type="text" 
                name="image" 
                value={eventData.image} 
                onChange={handleChange} 
                className="anime-input"
                placeholder="Enter image URL (optional)"
              />
            </div>
            
            <div className="form-group">
              <label>Registration Link</label>
              <input 
                type="text" 
                name="registrationLink" 
                value={eventData.registrationLink} 
                onChange={handleChange} 
                className="anime-input"
                placeholder="Enter registration link (optional)"
              />
            </div>
          </>
        )}
        
        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description" 
            value={eventData.description} 
            onChange={handleChange} 
            required 
            className="anime-input"
            placeholder="Enter event description"
            rows="4"
          ></textarea>
        </div>
        
        <button type="submit" className="btn anime-btn">
          <i className="fas fa-plus-circle"></i> {isAdmin ? 'Add Event' : 'Submit Registration'}
        </button>
      </form>
      
      <div className="success-animation">
        <div className="success-icon">
          <i className="fas fa-check-circle"></i>
        </div>
        <p>{isAdmin ? 'Event added successfully!' : 'Registration submitted successfully!'}</p>
      </div>
    </div>
  );
}

export default EventForm; 