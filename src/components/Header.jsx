import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalDropdownOpen, setLegalDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLegalDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isHomePage = location.pathname === '/';

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto px-8 md:px-12 lg:px-20 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <img src="/vite.svg" alt="TalentAI" className="w-10 h-10 mr-3" />
            <span className="text-2xl font-bold text-gray-900">TalentAI</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {isHomePage ? (
              <>
                <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium transition">Home</a>
                <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium transition">Services</a>
                <a href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition">Pricing</a>
                <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium transition">About</a>
                <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</a>
                <a href="#testimonials" className="text-gray-600 hover:text-blue-600 font-medium transition">Testimonials</a>
              </>
            ) : (
              <>
                <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition">Home</Link>
                <Link to="/#services" className="text-gray-600 hover:text-blue-600 font-medium transition">Services</Link>
                <Link to="/#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition">Pricing</Link>
                <Link to="/#about" className="text-gray-600 hover:text-blue-600 font-medium transition">About</Link>
                <Link to="/#contact" className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</Link>
                <Link to="/#testimonials" className="text-gray-600 hover:text-blue-600 font-medium transition">Testimonials</Link>
              </>
            )}
            
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLegalDropdownOpen(!legalDropdownOpen)}
                className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition"
              >
                Legal
                <ChevronDown className={`w-4 h-4 transition-transform ${legalDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {legalDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                  <Link
                    to="/legal/terms"
                    onClick={() => setLegalDropdownOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition"
                  >
                    Terms of Service
                  </Link>
                  <Link
                    to="/legal/privacy"
                    onClick={() => setLegalDropdownOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/legal/cookies"
                    onClick={() => setLegalDropdownOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition"
                  >
                    Cookie Policy
                  </Link>
                  <Link
                    to="/legal/return"
                    onClick={() => setLegalDropdownOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition"
                  >
                    Returns Policy
                  </Link>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            {isHomePage ? (
              <>
                <a href="#home" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Home</a>
                <a href="#services" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Services</a>
                <a href="#about" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">About</a>
                <a href="#pricing" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Pricing</a>
                <a href="#testimonials" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Testimonials</a>
                <a href="#contact" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Contact</a>
              </>
            ) : (
              <>
                <Link to="/" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Home</Link>
                <Link to="/#services" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Services</Link>
                <Link to="/#about" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">About</Link>
                <Link to="/#pricing" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Pricing</Link>
                <Link to="/#testimonials" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Testimonials</Link>
                <Link to="/#contact" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Contact</Link>
              </>
            )}
            <div className="border-t border-gray-200 mt-2 pt-2">
              <p className="px-2 py-1 text-sm font-semibold text-gray-500">Legal</p>
              <Link to="/legal/terms" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Terms of Service</Link>
              <Link to="/legal/privacy" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Privacy Policy</Link>
              <Link to="/legal/cookies" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Cookie Policy</Link>
              <Link to="/legal/return" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Returns Policy</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;