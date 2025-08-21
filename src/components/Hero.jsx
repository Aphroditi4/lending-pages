import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-image"></div>
        <div className="gradient-overlay"></div>
      </div>
      
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">     
            <h1 className="hero-title">
              <span className="title-line fade-in-left">
                <span className="title-word">Advanced</span>
              </span>
              <span className="title-line fade-in-left">
                <span className="title-word gradient-text">Advertising</span>
              </span>
              <span className="title-line fade-in-left">
                <span className="title-word">Analytics</span>
              </span>
            </h1>
            
            <p className="hero-description fade-in-left">
              Transform your marketing campaigns with data-driven insights. Real-time analytics, ROI tracking, and comprehensive reporting to maximize your advertising performance across all channels.
            </p>
            
            <div className="hero-stats fade-in-left">
              <div className="stat-item">
                <h3 className="stat-number">500M+</h3>
                <p className="stat-label">IMPRESSIONS TRACKED</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">15K+</h3>
                <p className="stat-label">ACTIVE CAMPAIGNS</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-number">3.5x</h3>
                <p className="stat-label">AVERAGE ROI</p>
              </div>
            </div>
          </div>
          
          <div className="hero-right">
            <div className="floating-cards">
              <div className="info-card card-1 fade-in-right">
                <div className="card-header">
                  <i className="fas fa-chart-line"></i>
                  <span>Real-Time Insights</span>
                </div>
                <p>Monitor campaign performance instantly</p>
              </div>
              
              <div className="info-card card-2 fade-in-right">
                <div className="card-header">
                  <i className="fas fa-brain"></i>
                  <span>AI-Powered</span>
                </div>
                <p>Machine learning optimization algorithms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;