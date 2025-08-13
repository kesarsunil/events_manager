import React, { createContext, useState, useEffect, useContext } from 'react';

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [bookingRequests, setBookingRequests] = useState([]);
  const [eventRegistrations, setEventRegistrations] = useState([]);
  const [stallTypes, setStallTypes] = useState([
    {
      id: 'food',
      name: 'Food Stalls',
      description: 'Perfect for food vendors, snacks, beverages, and culinary experiences',
      icon: 'fas fa-utensils',
      sizes: ['10x10', '15x15', '20x20'],
      basePrice: 1000,
      available: true,
      features: ['Power supply', 'Water connection', 'Waste disposal', 'Storage space'],
      color: '#2563eb',
      capacity: 10,
      availableCapacity: 10
    },
    {
      id: 'tech',
      name: 'Tech Booths',
      description: 'Ideal for tech demonstrations, gadget displays, and digital experiences',
      icon: 'fas fa-laptop',
      sizes: ['15x15', '20x20'],
      basePrice: 1500,
      available: true,
      features: ['High-speed internet', 'Power backup', 'Display screens', 'Tech support'],
      color: '#7c3aed',
      capacity: 8,
      availableCapacity: 8
    },
    {
      id: 'craft',
      name: 'Craft Corner',
      description: 'Perfect for artisans, handicrafts, and creative workshops',
      icon: 'fas fa-paint-brush',
      sizes: ['10x10', '15x15'],
      basePrice: 800,
      available: true,
      features: ['Display shelves', 'Workshop space', 'Basic tools', 'Storage'],
      color: '#db2777',
      capacity: 15,
      availableCapacity: 15
    },
    {
      id: 'game',
      name: 'Game Station',
      description: 'Designed for gaming events, competitions, and interactive entertainment',
      icon: 'fas fa-gamepad',
      sizes: ['15x15', '20x20'],
      basePrice: 1200,
      available: true,
      features: ['Gaming setup', 'Sound system', 'Seating area', 'Competition space'],
      color: '#059669',
      capacity: 5,
      availableCapacity: 5
    }
  ]);
  
  useEffect(() => {
    // Load data from localStorage on component mount
    const storedEvents = localStorage.getItem('events');
    const storedBookings = localStorage.getItem('bookingRequests');
    const storedStallTypes = localStorage.getItem('stallTypes');
    const storedEventRegistrations = localStorage.getItem('eventRegistrations');
    
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    }
    if (storedBookings) {
      setBookingRequests(JSON.parse(storedBookings));
    }
    if (storedStallTypes) {
      setStallTypes(JSON.parse(storedStallTypes));
    }
    if (storedEventRegistrations) {
      setEventRegistrations(JSON.parse(storedEventRegistrations));
    }
  }, []);
  
  // Save data to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('bookingRequests', JSON.stringify(bookingRequests));
  }, [bookingRequests]);

  useEffect(() => {
    localStorage.setItem('stallTypes', JSON.stringify(stallTypes));
  }, [stallTypes]);

  useEffect(() => {
    localStorage.setItem('eventRegistrations', JSON.stringify(eventRegistrations));
  }, [eventRegistrations]);
  
  const addEvent = (newEvent) => {
    setEvents(prevEvents => [...prevEvents, newEvent]);
  };
  
  const updateEvent = (updatedEvent) => {
    setEvents(events.map(event => 
      event.id === updatedEvent.id ? updatedEvent : event
    ));
  };
  
  const deleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
  };
  
  const getEvents = () => {
    return events;
  };
  
  const getDepartmentEvents = (department) => {
    return events.filter(event => event.department === department);
  };

  const addBookingRequest = (request) => {
    setBookingRequests(prevRequests => [...prevRequests, {
      ...request,
      status: 'pending',
      requestId: Date.now()
    }]);
  };

  const updateBookingStatus = (requestId, status) => {
    setBookingRequests(prevRequests => {
      const updatedRequests = prevRequests.map(request => {
        if (request.requestId === requestId) {
          // Update the request status
          const updatedRequest = { ...request, status };
          
          // If status is changing to approved, reduce stall capacity
          if (status === 'approved' && request.status !== 'approved') {
            // Reduce the stall capacity
            reduceStallCapacity(request.stallType);
          }
          
          // If status was previously approved but now it's not, increase capacity back
          if (request.status === 'approved' && status !== 'approved') {
            // Increase the stall capacity
            increaseStallCapacity(request.stallType);
          }
          
          return updatedRequest;
        }
        return request;
      });
      
      return updatedRequests;
    });
  };

  const getUserBookings = (userId) => {
    return bookingRequests.filter(request => request.userId === userId);
  };

  // Function to reduce stall capacity when a booking is approved
  const reduceStallCapacity = (stallId) => {
    if (!stallId) return;
    
    setStallTypes(prevStalls => 
      prevStalls.map(stall => {
        if (stall.id === stallId) {
          const availableCapacity = stall.availableCapacity !== undefined 
            ? Math.max(0, stall.availableCapacity - 1) 
            : Math.max(0, stall.capacity - 1);
          
          return {
            ...stall,
            availableCapacity
          };
        }
        return stall;
      })
    );
  };
  
  // Function to increase stall capacity when a booking approval is revoked
  const increaseStallCapacity = (stallId) => {
    if (!stallId) return;
    
    setStallTypes(prevStalls => 
      prevStalls.map(stall => {
        if (stall.id === stallId) {
          const availableCapacity = stall.availableCapacity !== undefined 
            ? Math.min(stall.capacity, stall.availableCapacity + 1) 
            : stall.capacity;
          
          return {
            ...stall,
            availableCapacity
          };
        }
        return stall;
      })
    );
  };
  
  // Function to get available capacity for a stall type
  const getStallAvailableCapacity = (stallId) => {
    const stall = stallTypes.find(s => s.id === stallId);
    if (!stall) return 0;
    
    if (stall.availableCapacity !== undefined) {
      return stall.availableCapacity;
    }
    
    // Count number of approved bookings for this stall type
    const approvedBookingsCount = bookingRequests.filter(
      r => r.stallType === stallId && r.status === 'approved'
    ).length;
    
    return Math.max(0, stall.capacity - approvedBookingsCount);
  };

  const updateStallType = (updatedStall) => {
    setStallTypes(prevStalls =>
      prevStalls.map(stall => {
        if (stall.id === updatedStall.id) {
          // Ensure capacity fields are preserved
          return {
            ...updatedStall,
            capacity: updatedStall.capacity || stall.capacity || 10,
            availableCapacity: updatedStall.availableCapacity !== undefined 
              ? updatedStall.availableCapacity 
              : stall.availableCapacity !== undefined 
                ? stall.availableCapacity 
                : updatedStall.capacity || stall.capacity || 10
          };
        }
        return stall;
      })
    );
  };

  const addStallType = (newStall) => {
    const capacity = newStall.capacity || 10;
    
    setStallTypes(prevStalls => [...prevStalls, {
      ...newStall,
      id: Date.now().toString(),
      available: true,
      capacity,
      availableCapacity: capacity
    }]);
  };

  const toggleStallAvailability = (stallId) => {
    setStallTypes(prevStalls =>
      prevStalls.map(stall =>
        stall.id === stallId ? { ...stall, available: !stall.available } : stall
      )
    );
  };

  const getAvailableStalls = () => {
    return stallTypes.filter(stall => stall.available);
  };
  
  // Function to register for an event
  const registerForEvent = (eventId, userData) => {
    const registration = {
      id: Date.now(),
      eventId,
      userData,
      registeredAt: new Date().toISOString()
    };
    
    setEventRegistrations(prev => [...prev, registration]);
    
    // Reduce the available capacity for the event
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        const availableCapacity = event.availableCapacity !== undefined 
          ? event.availableCapacity - 1 
          : event.capacity - 1;
        
        return {
          ...event,
          availableCapacity
        };
      }
      return event;
    }));
    
    return registration;
  };
  
  // Function to get all registrations for an event
  const getEventRegistrations = (eventId) => {
    return eventRegistrations.filter(reg => reg.eventId === eventId);
  };
  
  // Function to get registrations for a user
  const getUserEventRegistrations = (userId) => {
    return eventRegistrations.filter(reg => reg.userData.userId === userId);
  };
  
  // Function to get available capacity for an event
  const getEventAvailableCapacity = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return 0;
    
    if (event.availableCapacity !== undefined) {
      return event.availableCapacity;
    }
    
    const registrationsCount = eventRegistrations.filter(r => r.eventId === eventId).length;
    return event.capacity - registrationsCount;
  };
  
  return (
    <EventContext.Provider value={{ 
      events, 
      addEvent, 
      updateEvent, 
      deleteEvent,
      getEvents,
      getDepartmentEvents,
      bookingRequests,
      addBookingRequest,
      updateBookingStatus,
      getUserBookings,
      stallTypes,
      updateStallType,
      addStallType,
      toggleStallAvailability,
      getAvailableStalls,
      registerForEvent,
      getEventRegistrations,
      getUserEventRegistrations,
      getEventAvailableCapacity,
      getStallAvailableCapacity,
      eventRegistrations
    }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}; 