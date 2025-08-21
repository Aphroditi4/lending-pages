import React from 'react';
import { Features as Features8 } from './features-8';
import './Features.css';

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">ADVANCED TECHNOLOGY</span>
          <h2 className="section-title">Powerful <span className="highlight">Features</span> That Drive Results</h2>
          <p className="section-description">
            Leverage cutting-edge technology and intelligent automation to transform your advertising 
            strategy. Our platform combines real-time analytics, predictive insights, and seamless 
            integrations to deliver unparalleled performance and measurable growth.
          </p>
        </div>
      </div>
      <Features8 />
    </section>
  );
};

export default Features;