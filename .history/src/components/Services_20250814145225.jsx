import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: 'fas fa-chart-line',
      title: 'Campaign Analytics',
      description: 'Real-time performance tracking with comprehensive dashboards for all your advertising campaigns.',
      features: [
        'Real-time data visualization',
        'Custom KPI dashboards',
        'Automated reporting',
        'Cross-platform analytics'
      ]
    },
    {
      id: 2,
      icon: 'fas fa-users',
      title: 'Audience Intelligence',
      description: 'Deep audience insights and segmentation to reach the right customers at the right time.',
      features: [
        'Behavioral targeting',
        'Demographic analysis',
        'Interest mapping',
        'Lookalike audiences'
      ]
    },
    {
      id: 3,
      icon: 'fas fa-bullseye',
      title: 'Performance Optimization',
      description: 'AI-powered optimization tools to maximize your advertising ROI and campaign effectiveness.',
      features: [
        'A/B testing automation',
        'Bid optimization',
        'Creative performance',
        'Budget allocation'
      ]
    },
    {
      id: 4,
      icon: 'fas fa-chart-pie',
      title: 'Multi-Channel Attribution',
      description: 'Track customer journeys across all touchpoints to understand true campaign impact.',
      features: [
        'Cross-device tracking',
        'Attribution modeling',
        'Conversion path analysis',
        'Channel performance'
      ]
    }
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">MARKETING EXCELLENCE</span>
          <h2 className="section-title">Advanced <span className="highlight">Advertising</span> Analytics</h2>
          <p className="section-description">
            Transform your marketing strategy with data-driven insights and comprehensive campaign
            analysis. Our cutting-edge analytics platform delivers real-time performance metrics,
            audience intelligence, and actionable recommendations to maximize your advertising ROI.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#" className="service-link">
                Learn More <span className="arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;