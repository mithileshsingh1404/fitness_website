import React, { useState, useEffect } from 'react';
import { Modal, Form, Row, Col, Table, Badge } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { trainersData } from '../data/trainers';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaChalkboardTeacher, FaMoneyBillWave, FaCalendarAlt, FaPlus, FaCreditCard, FaCheckCircle } from 'react-icons/fa';

export const ProfileModal = ({ show, onHide }) => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <Modal show={show} onHide={onHide} centered contentClassName="modal-content-light rounded-4 overflow-hidden border-0">
      <div className="bg-primary-custom p-5 text-white text-center position-relative">
         <div className="position-absolute top-50 start-50 translate-middle opacity-10" style={{ fontSize: '150px' }}><FaUser /></div>
         <div className="bg-white p-2 rounded-circle d-inline-block shadow-lg mb-3">
            <FaUser className="text-primary-custom display-4" />
         </div>
         <h3 className="fw-bold mb-0">{user.name}</h3>
         <p className="opacity-75 mb-0">Member since {new Date().getFullYear()}</p>
      </div>
      <Modal.Body className="p-4 bg-white">
        <div className="d-flex align-items-center gap-4 mb-4 p-3 rounded-4 bg-light">
           <div className="bg-primary-custom p-3 rounded-4 text-white"><FaEnvelope /></div>
           <div>
              <div className="small text-muted fw-bold text-uppercase">Email Address</div>
              <div className="fw-bold text-dark">{user.email}</div>
           </div>
        </div>
        <div className="p-4 rounded-4 border-dashed-primary text-center">
           <h6 className="fw-bold text-primary-custom mb-2">Membership Status: Active</h6>
           <p className="text-muted small mb-0">You have access to all premium gym facilities and group classes.</p>
        </div>
      </Modal.Body>
      <div className="p-3 bg-light text-center border-top">
         <button className="btn-outline-custom rounded-pill px-5" onClick={onHide}>Close Profile</button>
      </div>
    </Modal>
  );
};

export const BookingsModal = ({ show, onHide }) => {
  const { user, bookings, addBooking } = useAuth();
  const [view, setView] = useState('list'); // 'list' | 'add' | 'payment'
  const [newBooking, setNewBooking] = useState({ mobile: '', address: '', trainerId: '', amount: 0 });
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  useEffect(() => {
    if (show) setView('list');
  }, [show]);

  const handleTrainerChange = (e) => {
    const id = parseInt(e.target.value);
    const trainer = trainersData.find(t => t.id === id);
    setSelectedTrainer(trainer);
    setNewBooking({ ...newBooking, trainerId: id, amount: trainer?.price || 0 });
  };

  const handleNextToPayment = (e) => {
    e.preventDefault();
    setView('payment');
  };

  const handleFinishBooking = (e) => {
    e.preventDefault();
    addBooking(newBooking.trainerId, newBooking.amount);
    alert('Booking Successful!');
    setView('list');
  };

  if (!user) return null;

  return (
    <Modal show={show} onHide={onHide} size={view === 'list' ? 'lg' : 'md'} centered contentClassName="modal-content-light rounded-4 overflow-hidden border-0">
      <Modal.Header closeButton className="bg-white border-0 p-4">
        <Modal.Title className="fw-bold text-uppercase">
           {view === 'list' ? 'My Active Bookings' : view === 'add' ? 'New Trainer Booking' : 'Order Summary & Payment'}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="p-4 bg-white min-h-400">
        <AnimatePresence mode="wait">
          {view === 'list' && (
            <motion.div key="list" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              {bookings.length === 0 ? (
                <div className="text-center py-5">
                   <div className="display-1 text-light mb-4"><FaCalendarAlt /></div>
                   <h5 className="text-muted">No active bookings found.</h5>
                   <p className="small text-muted mb-4">You haven't booked any trainers yet. Ready to start?</p>
                   <button className="btn-primary-custom rounded-pill px-4" onClick={() => setView('add')}>
                      <FaPlus className="me-2" /> Book a Trainer Now
                   </button>
                </div>
              ) : (
                <>
                  <div className="table-responsive">
                    <Table hover className="align-middle">
                      <thead className="bg-light">
                        <tr>
                          <th className="border-0 rounded-start">Trainer</th>
                          <th className="border-0">Amount</th>
                          <th className="border-0">Date</th>
                          <th className="border-0 rounded-end">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((b, i) => {
                          const trainer = trainersData.find(t => t.id === b.trainerId);
                          return (
                            <tr key={i}>
                              <td className="fw-bold text-dark d-flex align-items-center gap-3">
                                <img src={trainer?.image} width="40" height="40" className="rounded-circle object-fit-cover" alt="" />
                                {trainer?.name}
                              </td>
                              <td className="text-primary-custom fw-bold">${b.amount}</td>
                              <td className="text-muted small">{new Date(b.date).toLocaleDateString()}</td>
                              <td><Badge bg="success" className="rounded-pill px-3">Confirmed</Badge></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                  </div>
                  <div className="text-center mt-4">
                     <button className="btn-primary-custom rounded-pill py-2 px-5" onClick={() => setView('add')}>
                        <FaPlus className="me-2" /> Book Another Trainer
                     </button>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {view === 'add' && (
            <motion.div key="add" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Form onSubmit={handleNextToPayment}>
                 <Row className="g-3">
                    <Col md={6}>
                       <Form.Label className="small fw-bold text-muted">Full Name</Form.Label>
                       <Form.Control disabled value={user.name} className="bg-light border-0 py-2" />
                    </Col>
                    <Col md={6}>
                       <Form.Label className="small fw-bold text-muted">Email</Form.Label>
                       <Form.Control disabled value={user.email} className="bg-light border-0 py-2" />
                    </Col>
                    <Col md={12}>
                       <Form.Label className="small fw-bold text-muted">Mobile Number</Form.Label>
                       <Form.Control required type="tel" placeholder="+1 234 567 890" className="bg-white border-light py-2" onChange={e => setNewBooking({...newBooking, mobile: e.target.value})} />
                    </Col>
                    <Col md={12}>
                       <Form.Label className="small fw-bold text-muted">Address</Form.Label>
                       <Form.Control required as="textarea" rows={2} placeholder="Your full address here..." className="bg-white border-light" onChange={e => setNewBooking({...newBooking, address: e.target.value})} />
                    </Col>
                    <Col md={12}>
                       <Form.Label className="small fw-bold text-muted">Select Trainer</Form.Label>
                       <Form.Select required onChange={handleTrainerChange} className="bg-white border-light py-2">
                          <option value="">Choose a trainer...</option>
                          {trainersData.map(t => (
                            <option key={t.id} value={t.id}>{t.name} ({t.role})</option>
                          ))}
                       </Form.Select>
                    </Col>
                    <Col md={12}>
                       <div className="p-3 rounded-4 bg-light d-flex justify-content-between align-items-center">
                          <span className="fw-bold text-dark">Coaching Fee:</span>
                          <span className="display-6 fw-bold text-primary-custom">${newBooking.amount}</span>
                       </div>
                    </Col>
                 </Row>
                 <div className="d-flex gap-2 mt-4">
                    <button type="button" className="btn btn-light rounded-pill flex-grow-1" onClick={() => setView('list')}>Cancel</button>
                    <button type="submit" className="btn-primary-custom rounded-pill flex-grow-2 py-2">Proceed to Payment</button>
                 </div>
              </Form>
            </motion.div>
          )}

          {view === 'payment' && (
            <motion.div key="payment" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
               <div className="p-3 rounded-4 bg-light mb-4 border-start border-4 border-primary-custom">
                  <h6 className="fw-bold mb-1">Trainer: {selectedTrainer?.name}</h6>
                  <p className="small text-muted mb-0">Monthly Subscription: <span className="text-primary-custom fw-bold">${newBooking.amount}</span></p>
               </div>
               
               <Form onSubmit={handleFinishBooking}>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-bold">Card Number</Form.Label>
                    <Form.Control required type="text" placeholder="**** **** **** 4242" className="bg-white border-light" />
                  </Form.Group>
                  <Row>
                    <Col xs={7}>
                      <Form.Group className="mb-4">
                        <Form.Label className="small fw-bold">Expiry</Form.Label>
                        <Form.Control required type="text" placeholder="MM/YY" className="bg-white border-light" />
                      </Form.Group>
                    </Col>
                    <Col xs={5}>
                      <Form.Group className="mb-4">
                        <Form.Label className="small fw-bold">CVC</Form.Label>
                        <Form.Control required type="text" placeholder="123" className="bg-white border-light" />
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  <div className="p-3 bg-success bg-opacity-10 rounded-4 mb-4 text-center">
                     <FaCheckCircle className="text-success fs-3 mb-2" />
                     <p className="small text-success fw-bold mb-0">Payment information is secure and encrypted.</p>
                  </div>

                  <div className="d-flex gap-2">
                     <button type="button" className="btn btn-light rounded-pill flex-grow-1" onClick={() => setView('add')}>Back</button>
                     <button type="submit" className="btn-primary-custom rounded-pill flex-grow-2 py-2">Pay & Confirm Booking</button>
                  </div>
               </Form>
            </motion.div>
          )}
        </AnimatePresence>
      </Modal.Body>
    </Modal>
  );
};
