import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { href: isHomePage ? '#home' : '/#home', label: 'Home' },
    { href: isHomePage ? '#services' : '/#services', label: 'Services' },
    { href: isHomePage ? '#features' : '/#features', label: 'Features' },
    { href: isHomePage ? '#about' : '/#about', label: 'About' },
    { href: isHomePage ? '#pricing' : '/#pricing', label: 'Pricing' },
    { href: isHomePage ? '#testimonials' : '/#testimonials', label: 'Testimonials' },
    { href: isHomePage ? '#contact' : '/#contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Calculate scroll progress
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.nav')) {
        setIsMenuOpen(false);
      }
      if (isDropdownOpen && !event.target.closest('.dropdown')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen, isDropdownOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      
      <div className="container">
        <nav className="nav">
          <div className="logo-wrapper">
            <div className="logo-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path className="logo-path" d="M20 5L35 15V25L20 35L5 25V15L20 5Z" stroke="currentColor" strokeWidth="2"/>
                <circle className="logo-circle" cx="20" cy="20" r="8" fill="currentColor" opacity="0.2"/>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-main">Promet ADS</span>
              <span className="logo-sub">Analytics</span>
            </div>
          </div>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li 
                key={link.href}
                className="nav-item"
              >
                <a 
                  href={link.href}
                  onClick={(e) => {
                    if (!isHomePage) {
                      e.preventDefault();
                      navigate(link.href);
                    }
                    closeMenu();
                    setActiveLink(link.href);
                  }}
                  className={activeLink === link.href ? 'active' : ''}
                >
                  <span className="nav-text">{link.label}</span>
                  <span className="nav-indicator"></span>
                </a>
              </li>
            ))}
            
            {/* Documents Dropdown */}
            <li className="nav-item dropdown">
              <button 
                className={`dropdown-toggle ${isDropdownOpen ? 'active' : ''}`}
                onClick={toggleDropdown}
              >
                <span className="nav-text">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                  Resources
                </span>
                <svg className="dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              
              <div className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
                <div className="dropdown-section">
                  <h4>Legal</h4>
                  <Link to="/terms-of-service" className="dropdown-item" onClick={closeDropdown}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <div className="dropdown-item-content">
                      <span className="dropdown-item-title">Terms of Service</span>
                      <span className="dropdown-item-desc">Service terms and conditions</span>
                    </div>
                  </Link>
                  <Link to="/privacy-policy" className="dropdown-item" onClick={closeDropdown}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="11" width="18" height="10" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <div className="dropdown-item-content">
                      <span className="dropdown-item-title">Privacy Policy</span>
                      <span className="dropdown-item-desc">Data protection and privacy</span>
                    </div>
                  </Link>
                  <Link to="/cookie-policy" className="dropdown-item" onClick={closeDropdown}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="8"></circle>
                      <circle cx="12" cy="8" r="1"></circle>
                      <circle cx="15" cy="10" r="1"></circle>
                      <circle cx="9" cy="10" r="1"></circle>
                      <circle cx="10" cy="13" r="1"></circle>
                      <circle cx="14" cy="13" r="1"></circle>
                    </svg>
                    <div className="dropdown-item-content">
                      <span className="dropdown-item-title">Cookie Policy</span>
                      <span className="dropdown-item-desc">Cookie usage and preferences</span>
                    </div>
                  </Link>
                  <Link to="/returns-policy" className="dropdown-item" onClick={closeDropdown}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="3 12 7 8 7 12 15 12"></polyline>
                      <polyline points="21 12 17 16 17 12"></polyline>
                    </svg>
                    <div className="dropdown-item-content">
                      <span className="dropdown-item-title">Returns Policy</span>
                      <span className="dropdown-item-desc">Returns and refunds policy</span>
                    </div>
                  </Link>
                </div>
              </div>
            </li>
          </ul>
          
          <div className="nav-actions">
            <button 
              className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
            >
              <span className="menu-line"></span>
              <span className="menu-line"></span>
              <span className="menu-line"></span>
            </button>
          </div>
        </nav>
      </div>
      
      <div className="header-progress">
        <div className="progress-bar" style={{width: `${scrollProgress}%`}}></div>
      </div>
    </header>
  );
};

export default Header;