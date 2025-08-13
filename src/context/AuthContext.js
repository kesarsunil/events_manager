import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check localStorage for existing user session
    const userEmail = localStorage.getItem('userEmail');
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (userEmail) {
      setUser({
        email: userEmail,
        role: isAdmin ? 'admin' : 'user',
        isAdmin
      });
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await axios.post('http://localhost:3001/login', credentials, {
        withCredentials: true
      });
      
      const isAdmin = response.data.redirectTo === '/admin';
      const userData = {
        email: credentials.email,
        role: isAdmin ? 'admin' : 'user',
        isAdmin
      };
      
      setUser(userData);
      localStorage.setItem('userEmail', credentials.email);
      localStorage.setItem('isAdmin', isAdmin.toString());
      
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await axios.get('http://localhost:3001/logout', { withCredentials: true });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('userEmail');
      localStorage.removeItem('isAdmin');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); 