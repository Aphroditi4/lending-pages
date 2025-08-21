import React, { useState } from 'react';
import './Pricing.css';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional');

  const plans = {
    starter: {
      id: 'starter',
      name: 'Starter',
      price: '10',
      currency: '€',
      period: '/month',
      description: 'Perfect for small businesses starting with advertising analytics',
      features: [
        'Up to 5 campaigns',
        'Basic analytics dashboard',
        'Weekly reports',
        'Email support',
        'Data export (CSV)',
        'Basic integrations',
        '99.9% uptime guarantee'
      ],
      buttonText: 'Get Started',
      popular: false
    },
    professional: {
      id: 'professional',
      name: 'Professional',
      price: '20',
      currency: '€',
      period: '/month',
      description: 'Ideal for growing businesses with advanced analytics needs',
      features: [
        'Unlimited campaigns',
        'Advanced analytics & AI insights',
        'Real-time reporting',
        'Priority support 24/7',
        'API access',
        'Custom integrations',
        'Team collaboration (up to 10 users)',
        'Advanced data export formats',
        'Custom dashboard creation',
        'A/B testing tools'
      ],
      buttonText: 'Get Started',
      popular: true,
      badge: 'Most Popular'
    },
    enterprise: {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      currency: '',
      period: '',
      description: 'Tailored solutions for large organizations with specific needs',
      features: [
        'Everything in Professional',
        'Unlimited team members',
        'Dedicated account manager',
        'Custom features development',
        'On-premise deployment option',
        'SLA guarantee 99.99%',
        'Advanced security features',
        'Training & onboarding',
        'White-label options',
        'Custom contracts & billing'
      ],
      buttonText: 'Contact Us',
      popular: false
    }
  };

  const handlePlanClick = () => {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentPlan = plans[selectedPlan];

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">PRICING</span>
          <h2 className="section-title">
            Choose Your <span className="highlight">Perfect</span> Plan
          </h2>
          <p className="section-description">
            Transparent pricing that scales with your business growth
          </p>
        </div>

        <div className="pricing-switcher-container">
          {/* Plan Switcher */}
          <div className="plan-switcher">
            {Object.values(plans).map((plan) => (
              <button
                key={plan.id}
                className={`switcher-button ${selectedPlan === plan.id ? 'active' : ''}`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <span className="switcher-name">{plan.name}</span>
                {plan.price !== 'Custom' && (
                  <span className="switcher-price">{plan.currency}{plan.price}</span>
                )}
                {plan.price === 'Custom' && (
                  <span className="switcher-price">Custom</span>
                )}
                {plan.badge && (
                  <span className="switcher-badge">{plan.badge}</span>
                )}
              </button>
            ))}
          </div>

          {/* Plan Content */}
          <div className="plan-content">
            <div className="plan-details">
              <div className="plan-header">
                <div className="plan-info">
                  <h3 className="plan-name">{currentPlan.name}</h3>
                  <p className="plan-description">{currentPlan.description}</p>
                </div>
                <div className="plan-pricing">
                  <div className="pricing-amount">
                    {currentPlan.currency && (
                      <span className="currency">{currentPlan.currency}</span>
                    )}
                    <span className="price">{currentPlan.price}</span>
                    {currentPlan.period && (
                      <span className="period">{currentPlan.period}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="plan-features">
                <h4 className="features-title">What's included:</h4>
                <div className="features-grid">
                  {currentPlan.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M6 10L9 13L14 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="plan-action">
                <button 
                  className="plan-button"
                  onClick={handlePlanClick}
                >
                  {currentPlan.buttonText}
                </button>
                <p className="guarantee-text">
                  30-day money-back guarantee • No setup fees
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pricing-footer">
          <div className="footer-features">
            <div className="footer-feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <span>Secure Payment</span>
            </div>
            <div className="footer-feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 6v6l4 2"></path>
              </svg>
              <span>Cancel Anytime</span>
            </div>
            <div className="footer-feature">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span>Free Migration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;