import { motion } from 'framer-motion';
import { 
  Calendar, 
  Users, 
  CreditCard, 
  BarChart3, 
  Utensils, 
  Smartphone, 
  Shield, 
  Zap,
  Trophy,
  Heart,
  MessageSquare,
  Video,
  Target,
  Activity,
  Clock,
  Sparkles
} from 'lucide-react';
import { useState } from 'react';

const Features = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Never miss a session! AI-powered scheduling that syncs with your life',
      color: 'from-green-500 to-emerald-500',
      stats: '2x faster booking',
      benefit: 'Save 10+ hours weekly',
      size: 'large'
    },
    {
      icon: Trophy,
      title: 'Goal Tracking',
      description: 'Transform dreams into achievements with milestone-based progress tracking',
      color: 'from-emerald-600 to-green-600',
      stats: '94% goal success rate',
      benefit: 'Motivate clients better',
      size: 'medium'
    },
    {
      icon: Heart,
      title: 'Health Monitoring',
      description: 'Real-time vitals tracking with wearable device integration',
      color: 'from-green-600 to-teal-600',
      stats: 'Track 50+ metrics',
      benefit: 'Prevent injuries',
      size: 'medium'
    },
    {
      icon: BarChart3,
      title: 'Visual Analytics',
      description: 'Beautiful charts that tell your success story at a glance',
      color: 'from-teal-500 to-green-500',
      stats: 'Real-time insights',
      benefit: 'Data-driven decisions',
      size: 'large'
    },
    {
      icon: Utensils,
      title: 'Nutrition Magic',
      description: 'AI meal plans that adapt to preferences, allergies, and goals',
      color: 'from-green-700 to-emerald-700',
      stats: '5000+ recipes',
      benefit: 'Perfect macros always',
      size: 'medium'
    },
    {
      icon: Video,
      title: 'Live Sessions',
      description: 'HD video training with form correction and instant feedback',
      color: 'from-emerald-500 to-teal-500',
      stats: 'Global reach',
      benefit: 'Train anyone, anywhere',
      size: 'large'
    },
    {
      icon: MessageSquare,
      title: 'Community Hub',
      description: 'Build your tribe with group challenges and social features',
      color: 'from-green-600 to-emerald-600',
      stats: '85% retention boost',
      benefit: 'Stronger connections',
      size: 'medium'
    },
    {
      icon: Zap,
      title: 'Instant Automation',
      description: 'Set it and forget it - from payments to progress reports',
      color: 'from-emerald-600 to-green-500',
      stats: 'Zero manual work',
      benefit: 'Focus on training',
      size: 'medium'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden">
      {/* Animated background elements - more prominent without photo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-green-500/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/15 rounded-full filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-green-600/10 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, green 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-300 font-semibold">POWERFUL FEATURES</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Tools That Make You
            </span>
            <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-400 bg-clip-text text-transparent animate-gradient">
              Unstoppable
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Every feature is crafted to amplify your impact and multiply your success. 
            Join thousands of trainers who've revolutionized their business.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto"
        >
          {/* First large card */}
          {(() => {
            const feature = features[0];
            const Icon = feature.icon;
            return (
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredIndex(0)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group sm:col-span-2 md:col-span-2 lg:col-span-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/50 transition-all duration-300 h-full">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-4 sm:p-5">
                        <Icon className="w-full h-full text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                        <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-xs sm:text-sm text-green-400">
                          <Activity className="w-4 h-4" />
                          {feature.stats}
                        </span>
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ 
                            opacity: hoveredIndex === 0 ? 1 : 0,
                            x: hoveredIndex === 0 ? 0 : -10
                          }}
                          className="text-green-500 font-semibold text-sm"
                        >
                          → {feature.benefit}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* Medium cards */}
          {features.slice(1, 3).map((feature, index) => (
            <motion.div
              key={index + 1}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              onHoverStart={() => setHoveredIndex(index + 1)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 h-full">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-3">
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-xs text-green-400">
                  <Activity className="w-3 h-3" />
                  {feature.stats}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Second large card */}
          {(() => {
            const feature = features[3];
            const Icon = feature.icon;
            return (
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredIndex(3)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group sm:col-span-2 md:col-span-2 lg:col-span-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/50 transition-all duration-300 h-full">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-4 sm:p-5">
                        <Icon className="w-full h-full text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                        <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-xs sm:text-sm text-green-400">
                          <Activity className="w-4 h-4" />
                          {feature.stats}
                        </span>
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ 
                            opacity: hoveredIndex === 3 ? 1 : 0,
                            x: hoveredIndex === 3 ? 0 : -10
                          }}
                          className="text-green-500 font-semibold text-sm"
                        >
                          → {feature.benefit}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* Remaining medium cards */}
          {[features[4], features[5]].map((feature, index) => (
            <motion.div
              key={index + 4}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              onHoverStart={() => setHoveredIndex(index + 4)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-300 h-full">
                <div className="relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-3">
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-xs text-green-400">
                  <Activity className="w-3 h-3" />
                  {feature.stats}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Third large card */}
          {(() => {
            const feature = features[6];
            const Icon = feature.icon;
            return (
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredIndex(5)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group sm:col-span-2 md:col-span-2 lg:col-span-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/50 transition-all duration-300 h-full">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-4 sm:p-5">
                        <Icon className="w-full h-full text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
                        {feature.description}
                      </p>
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-sm text-green-400">
                        <Activity className="w-4 h-4" />
                        {feature.stats}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* Fourth large card */}
          {(() => {
            const feature = features[7];
            const Icon = feature.icon;
            return (
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                onHoverStart={() => setHoveredIndex(7)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative group sm:col-span-2 md:col-span-2 lg:col-span-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:border-green-500/50 transition-all duration-300 h-full">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity"></div>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 p-4 sm:p-5">
                        <Icon className="w-full h-full text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                        <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 bg-green-500/10 border border-green-500/30 rounded-full text-xs sm:text-sm text-green-400">
                          <Activity className="w-4 h-4" />
                          {feature.stats}
                        </span>
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ 
                            opacity: hoveredIndex === 7 ? 1 : 0,
                            x: hoveredIndex === 7 ? 0 : -10
                          }}
                          className="text-green-500 font-semibold text-sm"
                        >
                          → {feature.benefit}
                        </motion.span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

        </motion.div>

        {/* Bottom CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 p-6 sm:p-8 bg-gradient-to-r from-green-900/20 to-emerald-900/20 rounded-3xl border border-green-500/20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                <Target className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-white">Ready to Transform?</h3>
                <p className="text-sm sm:text-base text-gray-400">Join 50,000+ trainers already crushing it</p>
              </div>
            </div>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-bold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto"
            >
              Get Started Now
              <Sparkles className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Floating testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 max-w-md mx-auto"
        >
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/32?img=${i}`}
                  alt="User"
                  className="w-8 h-8 rounded-full border-2 border-black"
                />
              ))}
            </div>
            <span>
              <span className="text-green-400 font-semibold">15,847</span> trainers upgraded this week
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;