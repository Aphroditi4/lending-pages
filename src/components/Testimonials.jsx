import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      company: "TechCorp Solutions",
      text: "Promet ADS transformed our advertising strategy completely. We've seen a 300% increase in ROI within just three months of implementation.",
      rating: 5
    },
    {
      id: 2,
      name: "David Chen",
      company: "Growth Marketing Co",
      text: "The real-time analytics dashboard is incredible. We can now make data-driven decisions instantly, which has dramatically improved our campaign performance.",
      rating: 5
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      company: "Digital Ventures",
      text: "Finally, a platform that makes complex advertising data simple to understand. Our team adoption was seamless, and the results speak for themselves.",
      rating: 5
    },
    {
      id: 4,
      name: "Michael Thompson",
      company: "E-commerce Plus",
      text: "The AI-powered optimization features have saved us countless hours. Our campaigns now run more efficiently than ever before.",
      rating: 5
    },
    {
      id: 5,
      name: "Lisa Anderson",
      company: "Brand Innovators",
      text: "Outstanding platform with exceptional support. The multi-channel integration feature has been a game-changer for our marketing team.",
      rating: 5
    },
    {
      id: 6,
      name: "James Wilson",
      company: "StartUp Hub",
      text: "As a startup, we needed affordable yet powerful analytics. Promet ADS delivered beyond our expectations with enterprise-level features at a reasonable price.",
      rating: 5
    }
  ];

  const [showAll, setShowAll] = useState(false);
  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 3);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">TESTIMONIALS</span>
          <h2 className="section-title">
            What Our <span className="highlight">Clients</span> Say
          </h2>
          <p className="section-description">
            Trusted by thousands of businesses worldwide to transform their advertising performance
          </p>
        </div>

        <div className="testimonials-grid">
          {displayedTestimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-mark">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
              </div>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <h4 className="author-name">{testimonial.name}</h4>
                  <p className="author-company">{testimonial.company}</p>
                </div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {testimonials.length > 3 && (
          <div className="testimonials-actions">
            <button 
              className="load-more-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Less' : 'Load More Reviews'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;