import React, { useState } from 'react';

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      title: 'Candidate Matching',
      description: 'Advanced AI algorithms analyze skills, experience, and cultural fit to find perfect candidate-job matches with unprecedented accuracy.',
      stat: '95%',
      statLabel: 'Match Accuracy'
    },
    {
      title: 'Success Prediction',
      description: 'Predictive analytics forecast hiring success rates, employee retention, and performance potential before making hiring decisions.',
      stat: '87%',
      statLabel: 'Prediction Rate'
    },
    {
      title: 'Automated Screening',
      description: 'Intelligent automation screens thousands of applications instantly, identifying top talent while eliminating unconscious bias.',
      stat: '10x',
      statLabel: 'Faster Process'
    },
    {
      title: 'Real-time Analytics',
      description: 'Comprehensive dashboards provide instant insights into recruitment pipelines, candidate quality, and hiring metrics.',
      stat: '24/7',
      statLabel: 'Live Monitoring'
    },
    {
      title: 'Global Talent Pool',
      description: 'Access and evaluate candidates from around the world with multi-language support and cross-cultural assessment capabilities.',
      stat: '50+',
      statLabel: 'Countries'
    },
    {
      title: 'Compliance & Security',
      description: 'Enterprise-grade security with GDPR compliance, ensuring candidate data protection and regulatory adherence.',
      stat: '100%',
      statLabel: 'GDPR Compliant'
    }
  ];


  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-8 md:px-12 lg:px-20">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl">
            Transform your recruitment process with our comprehensive AI solutions
          </p>
        </div>

        {/* Unique asymmetric grid layout */}
        <div className="space-y-8">
          {/* First row - 2 large cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.slice(0, 2).map((service, index) => (
              <div 
                key={index}
                className="group relative p-8 rounded-2xl border-2 border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="text-5xl font-bold text-blue-600 mb-2">
                      {service.stat}
                    </div>
                    <div className="text-sm text-gray-600 uppercase tracking-wide">
                      {service.statLabel}
                    </div>
                  </div>
                  <div className="w-2 h-16 bg-blue-600 rounded-full opacity-20"></div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                
                {hoveredService === index && (
                  <div className="absolute inset-0 bg-blue-50 opacity-30 rounded-2xl"></div>
                )}
              </div>
            ))}
          </div>

          {/* Second row - 3 medium cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.slice(2, 5).map((service, index) => {
              const actualIndex = index + 2;
              return (
                <div 
                  key={actualIndex}
                  className="group relative p-6 rounded-xl border-2 border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredService(actualIndex)}
                  onMouseLeave={() => setHoveredService(null)}
                >
                  <div className="text-3xl font-bold text-blue-600 mb-4">
                    {service.stat}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Third row - 1 full width card */}
          <div className="grid grid-cols-1">
            {services.slice(5, 6).map((service, index) => {
              const actualIndex = index + 5;
              return (
                <div 
                  key={actualIndex}
                  className="group relative p-8 rounded-2xl border-2 border-gray-200 bg-gray-50 hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredService(actualIndex)}
                  onMouseLeave={() => setHoveredService(null)}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div>
                      <div className="text-4xl font-bold text-blue-600">
                        {service.stat}
                      </div>
                      <div className="text-sm text-gray-600 uppercase tracking-wide mt-1">
                        {service.statLabel}
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            All services include AI-powered insights, real-time updates, and dedicated support
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;