import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle, FaSignOutAlt, FaRocket, FaTasks } from 'react-icons/fa';

const Navigation = ({ onLoginClick, onProfileClick, onBookingsClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    alert('Logged out successfully!');
  };

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`transition-all duration-300 ${scrolled ? 'bg-white py-2 shadow-sm border-bottom border-light' : 'bg-transparent py-4'}`}
      style={{ transition: 'all 0.3s ease-in-out' }}
      variant={scrolled ? "light" : "dark"}
    >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3 text-uppercase">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-primary-custom">FIT</span><span className={scrolled ? "text-dark" : "text-white"}>PRO</span>
          </motion.div>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {['Home', 'Programs', 'Trainers', 'Pricing'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Nav.Link 
                  href={`#${item.toLowerCase()}`} 
                  className={`${scrolled ? "text-dark" : "text-white"} fw-semibold mx-2 text-uppercase`} 
                  style={{ letterSpacing: '1px', fontSize: '14px' }}
                >
                  {item}
                </Nav.Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="ms-lg-3 mt-3 mt-lg-0"
            >
              {isLoggedIn ? (
                <NavDropdown 
                  title={
                    <span className={`${scrolled ? 'text-dark' : 'text-white'} fw-bold d-inline-flex align-items-center gap-2`}>
                      <FaUserCircle className="fs-4 text-primary-custom" /> {user?.name}
                    </span>
                  } 
                  id="user-dropdown"
                  className="user-nav-dropdown"
                  align="end"
                >
                  <NavDropdown.Item onClick={onProfileClick} className="d-flex align-items-center gap-2 py-2">
                    <span className="bg-light p-1 rounded-circle"><FaUserCircle /></span> My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item onClick={onBookingsClick} className="d-flex align-items-center gap-2 py-2">
                    <span className="bg-light p-1 rounded-circle"><FaTasks /></span> My Bookings
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout} className="text-danger d-flex align-items-center gap-2 py-2">
                    <FaSignOutAlt /> Sign Out
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <button 
                  className="btn-primary-custom px-4 py-2 rounded-pill d-flex align-items-center gap-2" 
                  onClick={onLoginClick}
                >
                  <FaUserCircle /> JOIN NOW
                </button>
              )}
            </motion.div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
