import React, { useState } from 'react';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const plans = [
    { name: 'Starter', price: 10, id: 0 },
    { name: 'Professional', price: 20, id: 1 },
    { name: 'Enterprise', price: 'Custom', id: 2 }
  ];

  const allFeatures = [
    { 
      name: 'Candidate Analyses', 
      starter: '100/month', 
      professional: '1,000/month', 
      enterprise: 'Unlimited',
      description: 'AI-powered resume scanning and matching'
    },
    { 
      name: 'Matching Accuracy', 
      starter: '85%', 
      professional: '95%', 
      enterprise: '99%',
      description: 'Precision in candidate-job alignment'
    },
    { 
      name: 'Processing Speed', 
      starter: '5 seconds', 
      professional: '2 seconds', 
      enterprise: 'Real-time',
      description: 'Time to analyze each application'
    },
    { 
      name: 'Team Members', 
      starter: '1 user', 
      professional: '5 users', 
      enterprise: 'Unlimited',
      description: 'Collaborative workspace access'
    },
    { 
      name: 'API Access', 
      starter: 'Basic', 
      professional: 'Advanced', 
      enterprise: 'Full',
      description: 'Integration capabilities'
    },
    { 
      name: 'Support', 
      starter: 'Email', 
      professional: '24/7 Chat', 
      enterprise: 'Dedicated',
      description: 'Customer service availability'
    },
    { 
      name: 'Custom AI Training', 
      starter: '—', 
      professional: 'Quarterly', 
      enterprise: 'On-demand',
      description: 'Personalized model optimization'
    },
    { 
      name: 'Data Export', 
      starter: 'CSV', 
      professional: 'All formats', 
      enterprise: 'API + Custom',
      description: 'Export your data anywhere'
    }
  ];

  const getPlanValue = (feature, planId) => {
    if (planId === 0) return feature.starter;
    if (planId === 1) return feature.professional;
    return feature.enterprise;
  };

  return (
    <section id="pricing" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-8 md:px-12 lg:px-20">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Pay for what you need
          </h2>
          <p className="text-xl text-gray-600">
            One platform, three ways to grow
          </p>
        </div>

        {/* Main Pricing Interface */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left: Plan Selector */}
            <div>
              <div className="sticky top-8">
                {/* Plan Pills */}
                <div className="flex flex-col space-y-3 mb-8">
                  {plans.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
                        selectedPlan === plan.id 
                          ? 'border-blue-600 bg-blue-50 shadow-lg transform scale-105' 
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className={`text-2xl font-bold ${
                            selectedPlan === plan.id ? 'text-blue-600' : 'text-gray-900'
                          }`}>
                            {plan.name}
                          </h3>
                          <div className="mt-2">
                            {plan.price === 'Custom' ? (
                              <span className="text-3xl font-light text-gray-900">Custom pricing</span>
                            ) : (
                              <>
                                <span className="text-4xl font-light text-gray-900">${plan.price}</span>
                                <span className="text-gray-600 ml-2">/month</span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedPlan === plan.id 
                            ? 'border-blue-600' 
                            : 'border-gray-300'
                        }`}>
                          {selectedPlan === plan.id && (
                            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      {selectedPlan === plan.id && (
                        <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-12 bg-blue-600 rounded-r"></div>
                      )}
                    </button>
                  ))}
                </div>

                {/* CTA Button */}
                <a href="#contact" className="block w-full bg-gray-900 text-white py-4 px-8 rounded-xl font-semibold hover:bg-gray-800 transition-colors text-center">
                  {selectedPlan === 2 ? 'Contact Sales Team' : 'Start 14-Day Free Trial'}
                </a>

                <p className="text-center text-sm text-gray-500 mt-4">
                  No credit card required • Cancel anytime
                </p>
              </div>
            </div>

            {/* Right: Dynamic Features */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                What's included in {plans[selectedPlan].name}
              </h3>
              
              <div className="space-y-1">
                {allFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="group relative"
                    onMouseEnter={() => setHoveredFeature(index)}
                    onMouseLeave={() => setHoveredFeature(null)}
                  >
                    <div className={`flex justify-between items-center p-4 rounded-lg transition-all ${
                      hoveredFeature === index ? 'bg-gray-50' : ''
                    }`}>
                      <div className="flex-1">
                        <span className="text-gray-700 font-medium">{feature.name}</span>
                        {hoveredFeature === index && (
                          <p className="text-sm text-gray-500 mt-1 animate-fadeIn">
                            {feature.description}
                          </p>
                        )}
                      </div>
                      <div className={`text-right font-semibold transition-all ${
                        getPlanValue(feature, selectedPlan) === '—' 
                          ? 'text-gray-300' 
                          : 'text-gray-900'
                      }`}>
                        {getPlanValue(feature, selectedPlan)}
                      </div>
                    </div>
                    
                    {/* Progress indicator for comparative features */}
                    {!isNaN(parseInt(getPlanValue(feature, selectedPlan))) && (
                      <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gray-100">
                        <div 
                          className="h-full bg-blue-600 transition-all duration-500"
                          style={{ 
                            width: `${
                              selectedPlan === 0 ? '33%' : 
                              selectedPlan === 1 ? '66%' : 
                              '100%'
                            }`
                          }}
                        ></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Pricing;