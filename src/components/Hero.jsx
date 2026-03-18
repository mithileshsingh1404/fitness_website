import React, { useState } from 'react';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const scheduleData = [
  { 
    day: 'Monday', 
    focus: 'Chest & Triceps', 
    icon: 'bi-brightness-high', 
    detail: 'Push-ups, Bench press & Dips. Advantages: Increases upper body strength, improves posture, and builds powerful chest and arm muscles.', 
    videoSrc: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpobnJ4Z3R4ZnR4Z3R4ZnR4Z3R4ZnR4Z3R4ZnR4Z3R4ZnR4Z3R4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/vthhNCXN620/giphy.gif' 
  },
  { 
    day: 'Tuesday', 
    focus: 'Back & Biceps', 
    icon: 'bi-arrow-repeat', 
    detail: 'Deadlifts, pull-ups, barbell rows, bicep curls. Maintain a straight back during lifts.', 
    videoSrc: '/videos/tuesday.mp4' 
  },
  { 
    day: 'Wednesday', 
    focus: 'Legs & Core', 
    icon: 'bi-fire', 
    detail: 'Squats, lunges, calf raises, planks. Keep your core tight to support your lower back.', 
    videoSrc: '/videos/wednesday.mp4' 
  },
  { 
    day: 'Thursday', 
    focus: 'Shoulders & Abs', 
    icon: 'bi-bullseye', 
    detail: 'Overhead press, lateral raises, front raises, crunches.', 
    videoSrc: '/videos/thursday.mp4' 
  },
  { 
    day: 'Friday', 
    focus: 'Full Body HIIT', 
    icon: 'bi-lightning-charge', 
    detail: 'Burpees, sprints, kettlebell swings, box jumps. Keep heart rate elevated.', 
    videoSrc: '/videos/friday.mp4' 
  },
  { 
    day: 'Saturday', 
    focus: 'Active Recovery', 
    icon: 'bi-droplet', 
    detail: 'Light jogging, deep stretching, yoga mobility flows.', 
    videoSrc: '/videos/saturday.mp4' 
  },
  { 
    day: 'Sunday', 
    focus: 'Rest Day', 
    icon: 'bi-cup-hot', 
    detail: 'Adequate hydration, full nutrition focus, rest your muscles.', 
    videoSrc: '' 
  },
];

const Hero = () => {
  const [showMainModal, setShowMainModal] = useState(false);
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);

  const handleCloseMain = () => setShowMainModal(false);
  const handleShowMain = () => setShowMainModal(true);

  const handleCloseLearnMore = () => setShowLearnMoreModal(false);
  const handleShowLearnMore = () => setShowLearnMoreModal(true);

  const handleDayClick = (dayItem) => {
    setSelectedDay(dayItem);
  };

  const handleCloseDay = () => setSelectedDay(null);

  return (
    <>
      <section 
        id="home" 
        className="position-relative d-flex align-items-center"
        style={{
          minHeight: '100vh',
          background: `linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.6)), url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop') center/cover no-repeat`,
          backgroundAttachment: 'fixed',
        }}
      >
        <Container className="position-relative z-1">
          <Row className="align-items-center min-vh-100">
            <Col lg={8} md={10} className="pt-5 mt-5">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <h5 className="text-primary-custom text-uppercase fw-bold mb-3 tracking-widest" style={{ letterSpacing: '4px' }}>
                  Build Your Body Strong
                </h5>
                <h1 className="display-1 fw-bolder text-white mb-4 lh-1" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
                  ELEVATE <br />
                  YOUR <span className="text-primary-custom line-through-custom position-relative">LIMITS</span>
                </h1>
                <p className="lead text-light mb-5 fs-5" style={{ maxWidth: '600px', opacity: 0.9 }}>
                  Welcome to FITPRO, where we turn your fitness goals into reality. Join our community of dedicated individuals and start your transformational journey today.
                </p>
                
                <div className="d-flex flex-wrap gap-3">
                  <motion.button 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary-custom"
                    onClick={handleShowMain}
                  >
                    <i className="bi bi-play-circle-fill me-2"></i> Get Started
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="btn-outline-custom"
                    onClick={handleShowLearnMore}
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
        
        {/* Decorative Elements */}
        <div 
          className="position-absolute bottom-0 start-0 w-100" 
          style={{ 
            height: '150px', 
            background: 'linear-gradient(to top, var(--bg-color), transparent)',
            zIndex: 0
          }}
        ></div>
      </section>

      {/* Main Weekly Plan Modal */}
      <Modal 
        show={showMainModal} 
        onHide={handleCloseMain} 
        size="lg" 
        centered
        contentClassName="modal-content-light shadow-2xl"
      >
        <Modal.Header closeButton className="modal-header-light pb-3">
          <Modal.Title className="fw-bold text-uppercase d-flex align-items-center gap-2">
             <i className="bi bi-calendar-week text-primary-custom"></i> Your Fitness Plan
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Row>
            <Col lg={6} className="mb-4 mb-lg-0">
              <h5 className="fw-bold mb-3 text-dark letter-spacing-2">Preview Exercise (3D)</h5>
              <motion.div 
                className="position-relative overflow-hidden rounded-4 border border-light border-2 bg-light d-flex align-items-center justify-content-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ aspectRatio: '1/1', padding: '0px' }}
              >
                {/* Stunning 3D body builder image */}
                <img 
                  src="/images/bodybuilder_3d.png" 
                  alt="3D Bodybuilder Workout Preview" 
                  className="w-100 h-100 object-fit-cover"
                />
              </motion.div>
            </Col>
            
            <Col lg={6}>
              <h5 className="fw-bold mb-3 text-dark letter-spacing-2">Click A Day To View Details</h5>
              <div className="pe-2" style={{ maxHeight: '420px', overflowY: 'auto' }}>
                <AnimatePresence>
                  {scheduleData.map((item, index) => (
                    <motion.div
                      key={item.day}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, backgroundColor: '#f1f5f9' }}
                      className="mb-3 d-flex p-3 rounded-3"
                      style={{ 
                        backgroundColor: '#f8fafc', 
                        borderLeft: `5px solid ${item.day === 'Rest Day' ? '#94a3b8' : '#ff4a3e'}`,
                        cursor: 'pointer',
                        border: '1px solid #e2e8f0'
                      }}
                      onClick={() => handleDayClick(item)}
                    >
                      <div className="me-3 mt-1 text-primary-custom">
                        <i className={`bi ${item.icon} fs-4`}></i>
                      </div>
                      <div>
                        <h6 className="mb-0 text-dark fw-bold">{item.day}</h6>
                        <div className="fw-semibold text-primary-custom small text-uppercase mb-1">{item.focus}</div>
                        <p className="text-muted small mb-0 lh-sm">{item.detail}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>

      {/* Day Details Modal */}
      <Modal 
        show={!!selectedDay} 
        onHide={handleCloseDay} 
        size="md" 
        centered
        contentClassName="modal-content-light shadow-xl overflow-hidden"
      >
        <Modal.Header closeButton className="modal-header-light pb-3">
          <Modal.Title className="fw-bold text-uppercase d-flex align-items-center gap-2">
            <span className="text-primary-custom">{selectedDay?.day}</span> Workout
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          {selectedDay?.videoSrc ? (
            <div style={{ height: '300px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
              {selectedDay.videoSrc.endsWith('.gif') ? (
                <img 
                  src={selectedDay.videoSrc} 
                  className="w-100 h-100 object-fit-contain" 
                  alt={selectedDay.focus} 
                />
              ) : (
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-100 h-100 object-fit-cover"
                >
                  <source src={selectedDay.videoSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          ) : (
             <div className="d-flex align-items-center justify-content-center bg-light" style={{ height: '300px' }}>
                <div className="text-center">
                   <i className="bi bi-cup-hot text-primary-custom" style={{ fontSize: '4rem' }}></i>
                   <h4 className="mt-3 text-dark">Enjoy Your Rest</h4>
                </div>
             </div>
          )}
          
          <div className="p-4 bg-white">
             <h5 className="text-dark fw-bold">{selectedDay?.focus}</h5>
             <p className="text-muted mb-0">{selectedDay?.detail}</p>
          </div>
        </Modal.Body>
        <Modal.Footer className="modal-footer-light d-flex justify-content-center">
          <button className="btn-outline-custom w-100 rounded-pill" onClick={handleCloseDay}>
            Close Video
          </button>
        </Modal.Footer>
      </Modal>

      {/* Learn More - Diet & Lifestyle Modal */}
      <Modal 
        show={showLearnMoreModal} 
        onHide={handleCloseLearnMore} 
        size="xl" 
        centered
        scrollable
        contentClassName="modal-content-light shadow-2xl overflow-hidden"
      >
        <Modal.Header closeButton className="modal-header-light pb-4">
          <Modal.Title className="fw-bold text-uppercase d-flex align-items-center gap-3">
            <i className="bi bi-info-circle-fill text-primary-custom fs-2"></i>
            <div>
              <span className="text-primary-custom">Elevate</span> Your Lifestyle
              <div className="small text-muted fw-normal fs-6 mt-1">Holistic Approach to Fitness & Health</div>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 bg-white">
          {/* Hero Banner Section in Modal */}
          <div className="position-relative" style={{ height: '300px', overflow: 'hidden' }}>
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop" 
              className="w-100 h-100 object-fit-cover" 
              alt="Healthy Lifestyle" 
              style={{ filter: 'brightness(0.7)' }}
            />
            <div className="position-absolute top-50 start-50 translate-middle text-center w-100 p-4">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="display-5 fw-bold text-white shadow-text"
              >
                Beyond The Gym
              </motion.h2>
              <p className="lead text-white d-inline-block pb-2 border-bottom border-primary-custom">Your journey to a better version starts here</p>
            </div>
          </div>

          <Container className="py-5">
            <Row className="gy-5">
              {/* Advantages of Exercise */}
              <Col lg={4}>
                <motion.div 
                  initial={{ opacity: 0, x: -30 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  className="p-4 rounded-4 bg-light h-100 border border-light shadow-sm transition-all"
                >
                  <div className="bg-primary-custom p-3 rounded-circle d-inline-block mb-4 shadow">
                    <i className="bi bi-heart-pulse-fill text-white fs-3"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Exercise Benefits</h4>
                  <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Mental Health:</strong> Reduces stress, anxiety, and symptoms of depression through endorphin release.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Longevity:</strong> Regular activity lowers risk of chronic diseases and improves heart health.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Metabolism:</strong> Increases resting metabolic rate, making weight management sustainable.</span>
                    </li>
                  </ul>
                </motion.div>
              </Col>

              {/* Diet & Nutrition */}
              <Col lg={4}>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  className="p-4 rounded-4 bg-light h-100 border border-light shadow-sm transition-all"
                >
                  <div className="bg-success p-3 rounded-circle d-inline-block mb-4 shadow" style={{backgroundColor: '#2ecc71 !important'}}>
                    <i className="bi bi-egg-fried text-white fs-3"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Nutrition Power</h4>
                  <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                    <li className="d-flex align-items-<ctrl94> gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Protein First:</strong> Essential for muscle repair and satiety. Aim for 1.6g-2.2g per kg of body weight.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Hydration:</strong> Water is key for performance. Drink at least 3-4 liters daily.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Whole Foods:</strong> Prioritize nutrient density over calorie counting alone.</span>
                    </li>
                  </ul>
                </motion.div>
              </Col>

              {/* Lifestyle Changes */}
              <Col lg={4}>
                <motion.div 
                  initial={{ opacity: 0, x: 30 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true }} 
                  className="p-4 rounded-4 bg-light h-100 border border-light shadow-sm transition-all"
                >
                  <div className="bg-info p-3 rounded-circle d-inline-block mb-4 shadow" style={{backgroundColor: '#3498db !important'}}>
                    <i className="bi bi-moon-stars-fill text-white fs-3"></i>
                  </div>
                  <h4 className="fw-bold mb-3">Lifestyle Pillars</h4>
                  <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Sleep Quality:</strong> 7-9 hours of deep sleep is where the actual muscle growth happens.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Consistency:</strong> Discipline beats motivation. Show up even when you don't feel like it.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-check2-circle text-primary-custom mt-1"></i>
                      <span><strong>Recovery:</strong> Rest days are mandatory. Overtraining leads to injuries and burnout.</span>
                    </li>
                  </ul>
                </motion.div>
              </Col>
            </Row>

            <Row className="mt-5">
              <Col xs={12}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-light p-5 rounded-4 text-center border border-light"
                >
                  <h3 className="fw-bold text-dark mb-4">Start Your Transformation Today</h3>
                  <p className="text-muted mx-auto mb-4" style={{ maxWidth: '700px' }}>
                    Fitness is not a destination, it's a way of life. By combining proper training, strategic nutrition, and healthy habits, you unlock your true potential.
                  </p>
                  <button className="btn-primary-custom rounded-pill" onClick={handleCloseLearnMore}>I'm Ready To Change</button>
                </motion.div>
              </Col>
            </Row>
          </Container>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Hero;
