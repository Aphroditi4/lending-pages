import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { 
  HiOutlineLightningBolt, 
  HiOutlineShieldCheck, 
  HiOutlineColorSwatch, 
  HiOutlineUserGroup 
} from 'react-icons/hi';
import {
  RiVipCrownLine,
  RiRocketLine
} from 'react-icons/ri';

const Pricing = () => {
  // Left column - Main plan
  const mainPlan = {
    name: 'Professional Studio',
    price: '$20',
    period: '/month',
    description: 'Everything you need to run a successful interior design business',
    features: [
      'Unlimited design projects',
      '500GB cloud storage',
      'Advanced 3D visualization',
      'Client collaboration portal',
      'Custom branding & invoicing',
      'Priority 24/7 support',
      'Team management tools',
      'API integrations'
    ],
    icon: <RiVipCrownLine className="w-5 h-5" />
  };

  // Middle column - Feature cards
  const features = [
    {
      icon: <HiOutlineLightningBolt />,
      title: 'Fast Rendering',
      description: 'Lightning-fast 3D renders',
      gradient: 'from-yellow-400 to-orange-400',
      rotation: 'rotate-12'
    },
    {
      icon: <HiOutlineShieldCheck />,
      title: 'Secure Storage',
      description: 'Bank-level encryption',
      gradient: 'from-emerald-400 to-teal-400',
      rotation: '-rotate-12'
    },
    {
      icon: <HiOutlineColorSwatch />,
      title: 'Design Library',
      description: '10,000+ materials & items',
      gradient: 'from-purple-400 to-pink-400',
      rotation: 'rotate-6'
    },
    {
      icon: <HiOutlineUserGroup />,
      title: 'Team Collab',
      description: 'Real-time collaboration',
      gradient: 'from-blue-400 to-indigo-400',
      rotation: '-rotate-6'
    }
  ];

  // Right column - Two plans
  const additionalPlans = [
    {
      name: 'Starter',
      price: '$10',
      period: '/month',
      description: 'Perfect for freelance designers just getting started',
      features: [
        '5 active projects',
        '50GB storage',
        'Basic tools',
        'Email support'
      ],
      emphasized: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for large design firms',
      features: [
        'Unlimited everything',
        'Dedicated servers',
        'Custom workflows',
        'SLA guarantee'
      ],
      emphasized: false
    }
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Flexible pricing options designed to grow with your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column - Main Plan */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="relative h-full bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8 pt-10 border-2 border-amber-200 shadow-xl overflow-hidden">
              {/* Background decoration */}
              <div className="absolute -top-20 -right-20 text-amber-200/20">
                <RiVipCrownLine className="w-64 h-64 rotate-45" />
              </div>
              
              <div className="absolute top-3 right-4 z-20">
                <span className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  {mainPlan.icon} RECOMMENDED
                </span>
              </div>
              
              <div className="relative z-10">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{mainPlan.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{mainPlan.description}</p>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-slate-900">{mainPlan.price}</span>
                    <span className="text-slate-600 ml-2">{mainPlan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {mainPlan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 mr-3 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="block w-full">
                  <button className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all">
                    Start Free Trial
                  </button>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Middle Column - Two Plans */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6"
          >
            {additionalPlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-6 border ${
                  plan.emphasized 
                    ? 'border-amber-200 shadow-lg' 
                    : 'border-slate-200 shadow-md'
                }`}
              >
                <div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                    <p className="text-slate-600 text-sm mb-3">{plan.description}</p>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-slate-900">{plan.price}</span>
                      {plan.period && <span className="text-slate-600 ml-2">{plan.period}</span>}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-4 h-4 mr-2 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a href="#contact" className="block w-full">
                    <button className={`w-full py-2.5 rounded-lg font-medium transition-all ${
                      plan.emphasized
                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}>
                      {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                    </button>
                  </a>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right Column - Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-3"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200/80 hover:border-amber-300 transition-all duration-300 overflow-hidden hover:shadow-lg">
                  {/* Gradient accent line */}
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-[0.03]">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(251, 191, 36, 0.5) 35px, rgba(251, 191, 36, 0.5) 70px)`
                    }}></div>
                  </div>
                  
                  {/* Icon container */}
                  <div className="relative flex items-center gap-4 p-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="text-amber-600">
                        {React.cloneElement(feature.icon, { className: "w-5 h-5" })}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-slate-900">{feature.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{feature.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            <div className="pt-3 text-center">
              <p className="text-xs text-slate-500">
                All plans include 14-day free trial • No credit card required
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;