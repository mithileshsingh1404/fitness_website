import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    // Basic persistence simulation
    const savedUser = localStorage.getItem('fitness_user');
    const savedBookings = localStorage.getItem('fitness_bookings');
    const savedRatings = localStorage.getItem('fitness_ratings');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
    if (savedRatings) {
      setRatings(JSON.parse(savedRatings));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('fitness_user', JSON.stringify(userData));
  };

  const register = (userData) => {
    // In a real app, this would hit an API
    login(userData);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('fitness_user');
  };

  const addBooking = (trainerId, amount) => {
    const newBooking = { trainerId, amount, date: new Date().toISOString() };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('fitness_bookings', JSON.stringify(updatedBookings));
  };

  const rateTrainer = (trainerId, score) => {
    const updatedRatings = { ...ratings, [trainerId]: score };
    setRatings(updatedRatings);
    localStorage.setItem('fitness_ratings', JSON.stringify(updatedRatings));
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout, bookings, addBooking, ratings, rateTrainer }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
