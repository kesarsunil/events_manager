import React, { useState } from 'react';
import { useEvents } from '../context/EventContext';
import '../styles/event-registration.css';

function EventRegistrationForm({ onSuccess }) {
  const { addEvent } = useEvents();
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    date: '',
    location: '',
    description: '',
    capacity: '',
    registrationLink: '',
    imageUrl: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newEvent = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        availableCapacity: Number(formData.capacity)
      };
      
      await addEvent(newEvent);
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };

  return (
    <div className="event-registration-form">
      <h2>Register New Event</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title" className="required">Event Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter event title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="department" className="required">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            <option value="ece">ECE</option>
            <option value="cse">CSE</option>
            <option value="eee">EEE</option>
            <option value="it">IT</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date" className="required">Event Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location" className="required">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="Enter event location"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="required">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Enter event description"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="capacity" className="required">Capacity</label>
          <input
            type="number"
            id="capacity"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            placeholder="Enter event capacity"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="registrationLink">Registration Link</label>
          <input
            type="url"
            id="registrationLink"
            name="registrationLink"
            value={formData.registrationLink}
            onChange={handleChange}
            placeholder="Enter registration link (optional)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Enter image URL (optional)"
          />
        </div>

        <button type="submit" className="submit-btn">
          <i className="fas fa-plus-circle"></i>
          Register Event
        </button>
      </form>
    </div>
  );
}

export default EventRegistrationForm; 