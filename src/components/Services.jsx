import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHome,
  FaBuilding,
  FaRulerCombined,
  FaPalette,
  FaCouch,
  FaBriefcase
} from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaHome />,
      title: 'Residential Design',
      description: 'Transform living spaces into personalized sanctuaries that reflect your unique style.'
    },
    {
      icon: <FaBuilding />,
      title: 'Commercial Spaces',
      description: 'Create inspiring work environments that boost productivity and represent your brand.'
    },
    {
      icon: <FaRulerCombined />,
      title: 'Space Planning',
      description: 'Optimize every square foot with intelligent layouts that maximize functionality.'
    },
    {
      icon: <FaPalette />,
      title: 'Color Consultation',
      description: 'Expert color psychology and palette selection to create the perfect atmosphere.'
    },
    {
      icon: <FaCouch />,
      title: 'Furniture Curation',
      description: 'Hand-picked furniture selections that balance aesthetics, comfort, and durability.'
    },
    {
      icon: <FaBriefcase />,
      title: 'Project Management',
      description: 'End-to-end coordination ensuring your vision comes to life on time and budget.'
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-white via-slate-50/50 to-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Our Design Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your vision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="group"
            >
              <div className="relative h-full bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 hover:border-amber-200/60 overflow-hidden">
                {/* Large icon as background - half visible from right */}
                <div className="absolute -right-16 top-1/2 -translate-y-1/2">
                  <div className="text-amber-300/40 text-[120px]">
                    {service.icon}
                  </div>
                </div>
                
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-l from-white/50 via-white/80 to-white/95"></div>
                
                {/* Content */}
                <div className="relative z-10 p-7">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                
                {/* Top accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;