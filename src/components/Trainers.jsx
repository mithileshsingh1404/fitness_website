import React, { useState } from 'react';
import { Container, Row, Col, Card, Modal, Form } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaRegStar, FaUserCheck, FaDumbbell, FaEnvelope, FaLock, FaCreditCard, FaListUl, FaRegCheckCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { trainersData } from '../data/trainers';

const Trainers = ({ onLoginClick }) => {
  const { isLoggedIn, addBooking, ratings, rateTrainer, user } = useAuth();
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const handleBooking = (trainer) => {
    if (!isLoggedIn) {
      onLoginClick();
      return;
    }
    setSelectedTrainer(trainer);
    setShowPaymentModal(true);
  };

  const handleShowInfo = (trainer) => {
    setSelectedTrainer(trainer);
    setShowInfoModal(true);
  };

  const processPayment = (e) => {
    e.preventDefault();
    addBooking(selectedTrainer.id, selectedTrainer.price);
    alert('Payment Successful! Trainer Booked.');
    setShowPaymentModal(false);
  };

  const handleRating = (trainerId, score) => {
    if (!isLoggedIn) {
      onLoginClick();
      return;
    }
    rateTrainer(trainerId, score);
  };

  const renderRatingStars = (trainerId, currentRating) => {
    const userRating = ratings[trainerId];
    return (
      <div className="d-flex gap-1 text-warning justify-content-center mb-3 fs-5">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.span 
            key={star} 
            whileHover={{ scale: 1.2 }}
            style={{ cursor: 'pointer' }}
            onClick={() => handleRating(trainerId, star)}
          >
            {star <= (userRating || currentRating) ? <FaStar /> : <FaRegStar />}
          </motion.span>
        ))}
        <span className="text-muted small ms-2 d-flex align-items-center">
           ({userRating ? 'Your Rating' : (currentRating.toFixed(1))})
        </span>
      </div>
    );
  };

  return (
    <section id="trainers" className="py-5 bg-light-section">
      <Container className="py-5">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h6 className="text-primary-custom text-uppercase fw-bold letter-spacing-2">Expert Coaching</h6>
          <h2 className="display-4 fw-bold text-dark mb-3">Meet Our Certified Trainers</h2>
          <div className="mx-auto bg-primary-custom mb-4" style={{ width: '60px', height: '4px' }}></div>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Work with world-class professionals who are committed to your individual fitness journey and success.
          </p>
        </motion.div>

        <Row className="g-4">
          {trainersData.map((trainer, idx) => (
            <Col lg={4} md={6} key={trainer.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card className="border-0 shadow-sm rounded-4 overflow-hidden trainer-card h-100 bg-white">
                  <div className="position-relative" style={{ height: '350px' }}>
                    <Card.Img variant="top" src={trainer.image} className="h-100 object-fit-cover" />
                    <div className="position-absolute top-0 end-0 p-3">
                       <span 
                         onClick={() => handleShowInfo(trainer)}
                         className="bg-primary-custom text-white px-3 py-2 rounded-pill fw-bold small shadow-lg" 
                         style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                         onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                         onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                       >
                         ${trainer.price}/mo <span className="ms-1 small opacity-75">ⓘ</span>
                       </span>
                    </div>
                  </div>
                  <Card.Body className="text-center p-4">
                    <h4 className="fw-bold mb-1 text-dark">{trainer.name}</h4>
                    <p className="text-primary-custom small fw-bold text-uppercase mb-3">{trainer.role}</p>
                    
                    {renderRatingStars(trainer.id, trainer.rating)}
                    
                    <p className="text-muted small mb-4">{trainer.description}</p>
                    
                    <button 
                      className="btn-primary-custom w-100 rounded-pill"
                      onClick={() => handleBooking(trainer)}
                    >
                      Process Payment & Book
                    </button>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Trainer Info Modal */}
      <Modal 
        show={showInfoModal} 
        onHide={() => setShowInfoModal(false)} 
        centered 
        contentClassName="modal-content-light p-0 rounded-4 border-0 overflow-hidden"
      >
        <div className="bg-primary-custom p-4 text-white text-center">
           <h4 className="fw-bold mb-1">Coaching Process</h4>
           <p className="mb-0 opacity-75 small">What to expect from {selectedTrainer?.name}</p>
        </div>
        <Modal.Body className="p-4 bg-white">
          <div className="mb-4 text-center">
             <div className="display-5 fw-bold text-primary-custom mb-1">${selectedTrainer?.price}</div>
             <div className="text-muted small">MONTHLY INVESTMENT</div>
          </div>
          <h6 className="fw-bold text-dark mb-3"><FaListUl className="text-primary-custom me-2" /> Program Inclusions:</h6>
          <ul className="list-unstyled mb-4">
             {selectedTrainer?.process.map((step, i) => (
               <li key={i} className="mb-3 d-flex align-items-center gap-3 p-2 rounded-3 bg-light border-start border-4 border-primary-custom shadow-sm">
                  <FaRegCheckCircle className="text-primary-custom fs-5" />
                  <span className="text-muted small fw-semibold">{step}</span>
               </li>
             ))}
          </ul>
        </Modal.Body>
      </Modal>

      {/* Payment Processing Modal */}
      <Modal 
        show={showPaymentModal} 
        onHide={() => setShowPaymentModal(false)} 
        centered 
        contentClassName="modal-content-light p-4"
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold"><FaCreditCard className="text-primary-custom me-2" /> Booking Checkout</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="p-3 bg-light rounded-3 mb-4 d-flex align-items-center gap-3">
             <img src={selectedTrainer?.image} width="60" height="60" className="rounded-circle object-fit-cover" alt="" />
             <div>
                <h6 className="mb-0 fw-bold">{selectedTrainer?.name}</h6>
                <p className="mb-0 text-primary-custom small">${selectedTrainer?.price} Monthly Coaching</p>
             </div>
          </div>
          <Form onSubmit={processPayment}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold">Card Number</Form.Label>
              <Form.Control required type="text" placeholder="**** **** **** 4242" className="bg-white border-light" />
            </Form.Group>
            <Row>
              <Col>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">Expiry</Form.Label>
                  <Form.Control required type="text" placeholder="MM/YY" className="bg-white border-light" />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">CVC</Form.Label>
                  <Form.Control required type="text" placeholder="123" className="bg-white border-light" />
                </Form.Group>
              </Col>
            </Row>
            <button type="submit" className="btn-primary-custom w-100 rounded-pill py-2">
              Pay ${selectedTrainer?.price} and Register
            </button>
          </Form>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default Trainers;
