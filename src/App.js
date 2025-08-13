// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Stalls from './pages/Stalls';
import Events from './pages/Events';
import StallDetails from './pages/StallDetails';
import EventDetails from './pages/EventDetails';
import Contact from './pages/Contact';
import Department from './pages/Department';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddEvent from './pages/admin/AddEvent';
import ManageEvents from './pages/admin/ManageEvents';
import AdminBookings from './pages/admin/AdminBookings';
import AdminStalls from './pages/admin/AdminStalls';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import Login from './pages/Login';
import UserDashboard from './pages/user/UserDashboard';
import UserRegister from './pages/auth/UserRegister';
import RegisterEvent from './pages/user/RegisterEvent';
import StallBooking from './pages/user/StallBooking';
import ProtectedRoute from './components/ProtectedRoute';
import EventHalls from './pages/EventHalls';
import AdminEventHalls from './pages/AdminEventHalls';

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <div className="app">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<UserRegister />} />
            <Route path="/events" element={<><Navbar /><Events /></>} />

            {/* User routes */}
            <Route
              path="/user/*"
              element={
                <ProtectedRoute allowedRoles={['user']}>
                  <div>
                    <Navbar />
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="events" element={<Events />} />
                      <Route path="events/:id" element={<EventDetails />} />
                      <Route path="register-event" element={<RegisterEvent />} />
                      <Route path="stalls" element={<Stalls />} />
                      <Route path="stalls/:id" element={<StallDetails />} />
                      <Route path="booking" element={<StallBooking />} />
                      <Route path="contact" element={<Contact />} />
                      <Route path="dashboard" element={<UserDashboard />} />
                      <Route path="department/:deptId" element={<Department />} />
                    </Routes>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <div>
                    <Navbar />
                    <Routes>
                      <Route path="/" element={<AdminDashboard />} />
                      <Route path="manage-events" element={<ManageEvents />} />
                      <Route path="events" element={<ManageEvents />} />
                      <Route path="add-event" element={<AddEvent />} />
                      <Route path="stalls" element={<AdminStalls />} />
                      <Route path="bookings" element={<AdminBookings />} />
                      <Route path="event-halls" element={<AdminEventHalls />} />
                    </Routes>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Event Halls routes */}
            <Route path="/event-halls" element={<EventHalls />} />
          </Routes>
        </div>
      </EventProvider>
    </AuthProvider>
  );
}

export default App;