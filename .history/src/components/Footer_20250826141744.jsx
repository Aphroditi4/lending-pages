import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 py-16">
      <div className="container mx-auto px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <img src="/vite.svg" alt="TalentAI" className="w-10 h-10 mr-3" />
              <span className="text-2xl font-bold text-gray-900">TalentAI</span>
            </div>
            <p className="text-gray-600 max-w-md">
              Revolutionizing recruitment with AI-powered talent matching and predictive analytics. Transform your hiring process today.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-600 hover:text-blue-600 transition">Home</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-blue-600 transition">Services</a></li>
              <li><a href="#pricing" className="text-gray-600 hover:text-blue-600 transition">Pricing</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</a></li>
              <li><a href="#testimonials" className="text-gray-600 hover:text-blue-600 font-medium transition">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Contact</h3>
            <ul className="space-y-3 text-gray-600">
              <li>hello@talentai.com</li>
              <li>+1 (555) 123-4567</li>
              <li>San Francisco, CA 94105</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 mb-4 md:mb-0">
              © 2024 TalentAI. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-500 hover:text-blue-600 transition">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;