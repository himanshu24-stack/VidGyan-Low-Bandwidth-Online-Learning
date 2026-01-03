import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // On initial load, try to get user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('vidgyan_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem('vidgyan_user', JSON.stringify(userData));
    setUser(userData);
    // Navigation will be handled in the component that calls login
  };

  const logout = () => {
    localStorage.removeItem('vidgyan_user');
    setUser(null);
    navigate('/login'); // Redirect to login on logout
  };

  // --- NEW FUNCTION TO UPDATE USER (for profile page) ---
  const updateUser = (updatedData) => {
    if (!user) return;

    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('vidgyan_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);