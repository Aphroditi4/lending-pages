import React from 'react';
import AIChatDemo from './AIChatDemo';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-fixed bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to bottom right, rgba(255,255,255,0.75), rgba(219,234,254,0.75), rgba(233,213,255,0.75)), url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
        backgroundAttachment: 'fixed'
      }}
    >
      
      <div className="relative z-10 container mx-auto px-8 md:px-12 lg:px-20 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left side - AI Chat Demo with fixed width container */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-lg" style={{ width: '512px', maxWidth: '100%' }}>
              <AIChatDemo />
            </div>
          </div>
          
          {/* Right side - Text */}
          <div className="lg:pl-8 pt-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="text-gray-800">Revolutionize</span>
              <br />
              <span className="text-blue-600 text-6xl md:text-7xl">Recruitment</span>
            </h1>
            <p className="text-xl text-gray-700 mb-10 leading-relaxed max-w-lg">
              Our AI analyzes resumes in real-time, matching candidates to positions with unprecedented accuracy. We understand skills, experience, and cultural fit to find your perfect hire. Reduce time-to-hire by 75% while eliminating unconscious bias from your recruitment process.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;