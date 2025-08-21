import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  const stats = [
    { number: '10K+', label: 'Active Clients' },
    { number: '500M+', label: 'Ad Impressions Tracked' },
    { number: '98%', label: 'Client Retention' },
    { number: '150+', label: 'Team Members' }
  ];

  const values = [
    {
      title: 'Data-Driven Excellence',
      description: 'Every decision backed by comprehensive analytics and insights'
    },
    {
      title: 'Real-Time Performance',
      description: 'Instant access to your advertising metrics as they happen'
    },
    {
      title: 'Client Success',
      description: 'Dedicated support and strategic guidance for your growth'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-badge">WHO WE ARE</span>
              <h2 className="section-title">
                Transforming <span className="highlight">Advertising</span> Through Analytics
              </h2>
              <p className="about-description">
                AdMesadtrics is the leading advertising analytics platform trusted by thousands of brands worldwide. 
                We combine cutting-edge technology with deep industry expertise to deliver actionable insights 
                that drive real business results.
              </p>
              <p className="about-description">
                Since our founding in 2018, we've helped businesses optimize over $2 billion in ad spend, 
                achieving an average 45% improvement in ROI. Our mission is simple: make advertising 
                analytics accessible, actionable, and impactful for every business.
              </p>
            </div>
            
            <div className="about-image">
              <img src="/team-photo.png" alt="AdMetrics Team" className="team-photo" />
            </div>
          </div>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="values-section">
            <h3 className="values-title">Our Core Values</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;