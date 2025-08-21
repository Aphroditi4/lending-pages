import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-company">
            <h3 className="company-name">Promet ADS</h3>
            <p className="company-tagline">Empowering businesses with intelligent advertising analytics</p>
          </div>
          
          <nav className="footer-nav">
            {isHomePage ? (
              <>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#features">Features</a>
                <a href="#pricing">Pricing</a>
                <a href="#testimonials">Testimonials</a>
                <a href="#contact">Contact</a>
              </>
            ) : (
              <>
                <Link to="/#home">Home</Link>
                <Link to="/#about">About</Link>
                <Link to="/#services">Services</Link>
                <Link to="/#features">Features</Link>
                <Link to="/#pricing">Pricing</Link>
                <Link to="/#testimonials">Testimonials</Link>
                <Link to="/#contact">Contact</Link>
              </>
            )}
          </nav>
          
          <div className="footer-docs">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
            <Link to="/cookie-policy">Cookie Policy</Link>
            <Link to="/returns-policy">Returns Policy</Link>
          </div>
          
          
          <div className="footer-bottom">
            <p className="copyright">
              © {currentYear} Promet ADS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;