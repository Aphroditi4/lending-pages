import React, { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto px-8 md:px-12 lg:px-20 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src="/vite.svg" alt="TalentAI" className="w-10 h-10 mr-3" />
            <span className="text-2xl font-bold text-gray-900">TalentAI</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium transition">Home</a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium transition">Services</a>
            {/* <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition">Features</a> */}
            <a href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition">Pricing</a>
                        <a href="#about" className="text-gray-600 hover:text-blue-600 font-medium transition">About</a>

            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 font-medium transition">Testimonials</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium transition">Contact</a>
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
            <a href="#home" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Home</a>
            <a href="#services" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Services</a>
            <a href="#features" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Features</a>
            <a href="#about" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">About</a>
            <a href="#pricing" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Pricing</a>
            <a href="#testimonials" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Testimonials</a>
            <a href="#contact" className="block py-2 text-gray-600 hover:text-blue-600 font-medium">Contact</a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;