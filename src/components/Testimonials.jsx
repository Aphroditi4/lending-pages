import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowRight, Sparkles, TrendingUp, Users, Award } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Principal Designer',
      company: 'Mitchell Interiors',
      content: 'DesignPro has transformed how we manage projects. The 3D visualization tools are incredible, and our clients love the interactive portal.',
      highlight: 'Productivity increased by 40%',
      rating: 5,
      projectCount: '127 Projects',
      location: 'New York, USA'
    },
    {
      name: 'David Chen',
      role: 'Creative Director',
      company: 'Studio Chen',
      content: 'The most comprehensive platform for interior designers. From concept to completion, every tool we need is here.',
      highlight: 'Team collaboration revolutionized',
      rating: 5,
      projectCount: '89 Projects',
      location: 'San Francisco, USA'
    },
    {
      name: 'Emma Thompson',
      role: 'Founder & Lead Designer',
      company: 'Thompson Design Co.',
      content: 'As a boutique design firm, DesignPro gives us enterprise-level capabilities at an affordable price point.',
      highlight: 'Revision cycles reduced by 60%',
      rating: 5,
      projectCount: '64 Projects',
      location: 'London, UK'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Interior Architect',
      company: 'MR Architecture Studio',
      content: 'The AI-powered design suggestions have opened up creative possibilities I never imagined. It\'s like having a senior designer assistant.',
      highlight: 'Design time cut in half',
      rating: 5,
      projectCount: '156 Projects',
      location: 'Miami, USA'
    },
    {
      name: 'Lisa Wang',
      role: 'Design Director',
      company: 'Luxe Interiors Asia',
      content: 'Client presentations have never been more impressive. The VR walkthroughs close deals faster than ever before.',
      highlight: 'Client satisfaction at 98%',
      rating: 5,
      projectCount: '203 Projects',
      location: 'Singapore'
    },
    {
      name: 'James Anderson',
      role: 'Senior Designer',
      company: 'Anderson & Associates',
      content: 'The supplier integration and automated ordering system has streamlined our entire procurement process.',
      highlight: 'Procurement time saved 70%',
      rating: 5,
      projectCount: '91 Projects',
      location: 'Toronto, Canada'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white via-slate-50/50 to-white overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Loved by <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">10,000+</span> Designers
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover how top interior design professionals are transforming their workflow and delighting clients with DesignPro.
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              >
                <div className="order-2 lg:order-1">
                  <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full blur-3xl opacity-60"></div>
                    
                    <div className="relative z-10">
                      <Quote className="w-10 h-10 text-amber-500 mb-6" />
                      
                      <div className="flex mb-4">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      
                      <p className="text-2xl text-slate-800 mb-6 leading-relaxed font-medium">
                        "{testimonials[currentIndex].content}"
                      </p>
                      
                      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl p-4 mb-6">
                        <p className="text-amber-700 font-bold text-lg flex items-center gap-2">
                          <TrendingUp className="w-5 h-5" />
                          {testimonials[currentIndex].highlight}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center">
                          <span className="text-2xl font-bold text-amber-600">
                            {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-slate-900">
                            {testimonials[currentIndex].name}
                          </h4>
                          <p className="text-slate-600 font-medium">
                            {testimonials[currentIndex].role}
                          </p>
                          <p className="text-sm text-amber-600 font-semibold">
                            {testimonials[currentIndex].company}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-500">{testimonials[currentIndex].location}</p>
                          <p className="text-sm font-semibold text-amber-600">{testimonials[currentIndex].projectCount}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="order-1 lg:order-2">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative"
                  >
                    <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-50 rounded-3xl p-8 lg:p-12 shadow-xl">
                      <div className="grid grid-cols-3 gap-6 mb-8">
                        <div className="text-center">
                          <Users className="w-8 h-8 text-amber-600 mx-auto mb-3" />
                          <p className="text-3xl font-bold text-slate-900">{testimonials[currentIndex].projectCount.split(' ')[0]}</p>
                          <p className="text-sm text-slate-600">Projects</p>
                        </div>
                        <div className="text-center">
                          <TrendingUp className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
                          <p className="text-3xl font-bold text-slate-900">
                            {testimonials[currentIndex].highlight.match(/\d+/)?.[0] || '100'}%
                          </p>
                          <p className="text-sm text-slate-600">Growth</p>
                        </div>
                        <div className="text-center">
                          <Award className="w-8 h-8 text-amber-600 mx-auto mb-3" />
                          <p className="text-3xl font-bold text-slate-900">5.0</p>
                          <p className="text-sm text-slate-600">Rating</p>
                        </div>
                      </div>
                      <div className="bg-white rounded-2xl p-6">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Key Achievements</h3>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <span className="text-amber-500 mt-1">•</span>
                            <span className="text-slate-600">{testimonials[currentIndex].highlight}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-amber-500 mt-1">•</span>
                            <span className="text-slate-600">Successfully completed {testimonials[currentIndex].projectCount}</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-amber-500 mt-1">•</span>
                            <span className="text-slate-600">5-star client satisfaction rating</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center items-center mt-12 gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  className={`transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-12 h-3 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full'
                      : 'w-3 h-3 bg-slate-300 rounded-full hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex justify-center mt-6 gap-4">
              <button
                onClick={() => handleDotClick((currentIndex - 1 + testimonials.length) % testimonials.length)}
                onMouseEnter={() => setIsAutoPlaying(false)}
                className="group flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="text-slate-600 group-hover:text-amber-600 transition-colors">Previous</span>
              </button>
              <button
                onClick={() => handleDotClick((currentIndex + 1) % testimonials.length)}
                onMouseEnter={() => setIsAutoPlaying(false)}
                className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>Next Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;