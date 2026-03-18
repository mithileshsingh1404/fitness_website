import React, { useState } from 'react';
import { Modal, Form, Nav, Tab, Container, Row, Col } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaUserPlus, FaSignInAlt, FaEnvelope, FaLock, FaUser } from 'react-icons/fa';

const AuthModal = ({ show, onHide }) => {
  const [activeTab, setActiveTab] = useState('login');
  const { login, register } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = (e) => {
    e.preventDefault();
    if (activeTab === 'login') {
      login({ name: formData.email.split('@')[0], email: formData.email });
    } else {
      register({ name: formData.name, email: formData.email });
    }
    onHide();
    alert(activeTab === 'login' ? 'Logged in successfully!' : 'Registration complete!');
  };

  return (
    <Modal 
      show={show} 
      onHide={onHide} 
      size="md" 
      centered 
      contentClassName="modal-content-light shadow-2xl rounded-4 overflow-hidden border-0"
    >
      <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        <Modal.Header className="modal-header-light p-0 d-block border-0">
          <Row className="g-0 m-0">
            <Col xs={6} className={`p-3 text-center transition-all ${activeTab === 'login' ? 'bg-primary-custom text-white fw-bold' : 'bg-light text-muted'}`} style={{ cursor: 'pointer' }} onClick={() => setActiveTab('login')}>
              <FaSignInAlt className="me-2" /> LOGIN
            </Col>
            <Col xs={6} className={`p-3 text-center transition-all ${activeTab === 'register' ? 'bg-primary-custom text-white fw-bold' : 'bg-light text-muted'}`} style={{ cursor: 'pointer' }} onClick={() => setActiveTab('register')}>
               <FaUserPlus className="me-2" /> REGISTER
            </Col>
          </Row>
        </Modal.Header>
        <Modal.Body className="p-4 bg-white">
          <h2 className="text-center fw-bold mb-4">
             {activeTab === 'login' ? 'Welcome Back!' : 'Start Your Journey'}
          </h2>
          <Form onSubmit={handleAuth}>
            {activeTab === 'register' && (
              <Form.Group className="mb-4">
                <Form.Label className="small fw-bold text-muted"><FaUser className="me-2" />Full Name</Form.Label>
                <div className="position-relative">
                   <Form.Control required name="name" type="text" placeholder="John Doe" className="ps-0 border-0 border-bottom border-light rounded-0 shadow-none bg-transparent mb-1" style={{ fontSize: '1.1rem' }} onChange={handleChange} />
                </div>
              </Form.Group>
            )}
            
            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted"><FaEnvelope className="me-2" />Email Address</Form.Label>
              <Form.Control required name="email" type="email" placeholder="john@example.com" className="ps-0 border-0 border-bottom border-light rounded-0 shadow-none bg-transparent mb-1" style={{ fontSize: '1.1rem' }} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-5">
              <Form.Label className="small fw-bold text-muted"><FaLock className="me-2" />Password</Form.Label>
              <Form.Control required name="password" type="password" placeholder="••••••••" className="ps-0 border-0 border-bottom border-light rounded-0 shadow-none bg-transparent mb-1" style={{ fontSize: '1.1rem' }} onChange={handleChange} />
            </Form.Group>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="btn-primary-custom w-100 rounded-pill py-3 fw-bold tracking-widest"
            >
              {activeTab === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
            </motion.button>
          </Form>
          
          <div className="text-center mt-5">
             <p className="text-muted small mb-0">Join our elite community of fitness enthusiasts.</p>
             <p className="text-muted small">Access personalized plans and pro coaching.</p>
          </div>
        </Modal.Body>
      </Tab.Container>
    </Modal>
  );
};

export default AuthModal;
