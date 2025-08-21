import { motion } from 'framer-motion';
import { 
  FaLightbulb,
  FaPencilRuler,
  FaCube,
  FaChartLine,
  FaUsers,
  FaMobileAlt 
} from 'react-icons/fa';

const Features = () => {
  const mainFeatures = [
    {
      title: 'Smart Space Planning',
      description: 'AI-powered layouts that maximize every square foot with intelligent furniture placement and traffic flow optimization.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop',
      icon: <FaPencilRuler />
    },
    {
      title: '3D Visualization',
      description: 'Photorealistic renders and virtual walkthroughs bring your designs to life before implementation.',
      image: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=800&h=600&fit=crop',
      icon: <FaCube />
    },
    {
      title: 'Project Analytics',
      description: 'Track budgets, timelines, and resources with comprehensive dashboards and real-time insights.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop',
      icon: <FaChartLine />
    }
  ];

  const additionalFeatures = [
    {
      icon: <FaLightbulb className="w-5 h-5" />,
      title: 'Design Inspiration',
      description: 'Access curated galleries and mood boards'
    },
    {
      icon: <FaUsers className="w-5 h-5" />,
      title: 'Team Collaboration',
      description: 'Real-time sharing with clients and partners'
    },
    {
      icon: <FaMobileAlt className="w-5 h-5" />,
      title: 'Mobile Access',
      description: 'Work seamlessly across all your devices'
    }
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-white scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Powerful Features for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-yellow-500">
              Modern Designers
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Everything you need to create stunning interiors, manage projects, and grow your design business
          </p>
        </motion.div>

        {/* Main Features with Images */}
        <div className="space-y-20 mb-20">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-[300px] lg:h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-xl">
                          {feature.icon}
                        </div>
                        <h3 className="text-2xl font-bold">{feature.title}</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium mb-4">
                    <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                    Feature Highlight
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-50 to-amber-50/30 rounded-3xl p-8 lg:p-12"
        >
          <h3 className="text-2xl font-bold text-slate-900 text-center mb-8">
            And Much More
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white shadow-lg rounded-xl flex items-center justify-center text-amber-600 mx-auto mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;