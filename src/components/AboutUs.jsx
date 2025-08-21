import React from 'react';

const AboutUs = () => {
  return (
    <section 
      id="about" 
      className="relative py-32 bg-fixed bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95), rgba(255,255,255,0.92), rgba(255,255,255,0.95)), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="relative container mx-auto px-8 md:px-12 lg:px-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Revolutionizing recruitment through artificial intelligence since 2020
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're a team of recruitment veterans and AI researchers on a mission to transform how companies find talent. Our platform combines deep industry expertise with cutting-edge machine learning to create perfect matches between candidates and opportunities.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-blue-600">500</span>
            </div>
            <div className="text-gray-600">Agency Partners</div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-blue-600">1M</span>
            </div>
            <div className="text-gray-600">Successful Matches</div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-blue-600">95%</span>
            </div>
            <div className="text-gray-600">Match Accuracy</div>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-blue-600">50+</span>
            </div>
            <div className="text-gray-600">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;