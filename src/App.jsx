import React, { useState } from 'react';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import { ProfileModal, BookingsModal } from './components/UserPortals';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);

  const handleShowAuth = () => setShowAuthModal(true);
  const handleHideAuth = () => setShowAuthModal(false);

  const handleShowProfile = () => setShowProfileModal(true);
  const handleHideProfile = () => setShowProfileModal(false);

  const handleShowBookings = () => setShowBookingsModal(true);
  const handleHideBookings = () => setShowBookingsModal(false);

  return (
    <AuthProvider>
      <div className="app-container">
        <Navigation 
          onLoginClick={handleShowAuth} 
          onProfileClick={handleShowProfile}
          onBookingsClick={handleShowBookings}
        />
        <Hero />
        <Programs />
        <Trainers onLoginClick={handleShowAuth} />
        <Footer />
        
        <AuthModal 
          show={showAuthModal} 
          onHide={handleHideAuth} 
        />

        <ProfileModal 
          show={showProfileModal} 
          onHide={handleHideProfile} 
        />

        <BookingsModal 
          show={showBookingsModal} 
          onHide={handleHideBookings} 
        />
      </div>
    </AuthProvider>
  );
}

export default App;
