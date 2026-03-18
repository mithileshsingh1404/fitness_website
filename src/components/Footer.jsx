import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-light pt-5 pb-3 border-top border-light">
      <Container>
        <Row className="gy-4 mb-5">
          <Col lg={4} md={6}>
            <h3 className="fw-bold fs-3 text-uppercase text-dark mb-4">
              <span className="text-primary-custom">FIT</span>PRO
            </h3>
            <p className="text-muted pe-4">
              We provide the best fitness services with professional trainers and state-of-the-art equipment.
            </p>
            <div className="d-flex gap-3 mt-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="bg-white text-dark p-2 rounded-circle d-flex align-items-center justify-content-center border shadow-sm" 
                  style={{ width: '40px', height: '40px', transition: 'all 0.3s ease' }} 
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-color)'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'var(--primary-color)' }} 
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'black'; e.currentTarget.style.borderColor = '#dee2e6' }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Col>
          
          <Col lg={2} md={6}>
            <h5 className="text-dark fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              {['Home', 'About Us', 'Classes', 'Pricing', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-muted text-decoration-none hover-primary transition-all">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="text-dark fw-bold mb-4">Working Hours</h5>
            <ul className="list-unstyled text-muted d-flex flex-column gap-3">
              <li className="d-flex justify-content-between border-bottom border-light pb-2">
                <span>Monday - Friday:</span>
                <span className="text-dark fw-semibold">5:00 AM - 11:00 PM</span>
              </li>
              <li className="d-flex justify-content-between border-bottom border-light pb-2">
                <span>Saturday:</span>
                <span className="text-dark fw-semibold">6:00 AM - 9:00 PM</span>
              </li>
              <li className="d-flex justify-content-between pb-2">
                <span>Sunday:</span>
                <span className="text-primary-custom fw-semibold">Closed</span>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h5 className="text-dark fw-bold mb-4">Newsletter</h5>
            <p className="text-muted mb-4">Subscribe to our newsletter for the latest updates and offers.</p>
            <div className="input-group">
              <input type="email" className="form-control bg-white border-light text-dark" style={{ border: '2px solid #f1f5f9' }} placeholder="Email Address" aria-label="Email Address" />
              <button className="btn btn-primary-custom rounded-end" type="button" style={{ padding: '10px 15px' }}>
                <i className="bi bi-send-fill text-white"></i> Send
              </button>
            </div>
          </Col>
        </Row>
        
        <Row className="border-top border-light pt-4 mt-4">
          <Col md={6} className="text-center text-md-start">
            <p className="text-muted mb-0">&copy; {new Date().getFullYear()} FITPRO. All Rights Reserved.</p>
          </Col>
          <Col md={6} className="text-center text-md-end mt-3 mt-md-0">
            <a href="#" className="text-muted text-decoration-none me-3 hover-primary">Privacy Policy</a>
            <a href="#" className="text-muted text-decoration-none hover-primary">Terms of Service</a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
