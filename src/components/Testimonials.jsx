import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Personal Trainer',
      rating: 5,
      text: 'FitPro Elite completely transformed my approach to working with clients. I now spend 70% less time on administrative tasks and can focus on training. My income has doubled in 6 months!'
    },
    {
      name: 'Mike Thompson',
      role: 'Fitness Studio Owner',
      rating: 5,
      text: 'Managing a team of 12 trainers has become incredibly simple. Payment automation and scheduling has saved us dozens of hours per week. Best solution for fitness business!'
    },
    {
      name: 'Emma Davis',
      role: 'Fitness Nutritionist',
      rating: 5,
      text: 'The nutrition plan builder is a game changer! My clients love the personalized meal plans, and I save hours on macro calculations. The platform paid for itself in the first month.'
    },
    {
      name: 'David Wilson',
      role: 'CrossFit Trainer',
      rating: 5,
      text: 'Client progress tracking has become visual and motivating. Charts, statistics, automated reports - everything helps clients see results and continue training.'
    },
    {
      name: 'Olivia Brown',
      role: 'Yoga Instructor',
      rating: 5,
      text: 'The mobile app for clients is a game changer! They can book classes, watch video lessons, and communicate with me in one place. Client retention increased by 40%.'
    },
    {
      name: 'Alex Rodriguez',
      role: 'Online Trainer',
      rating: 5,
      text: 'Switched completely to online training with FitPro Elite. Video consultations, automated reminders, online payments - everything works like clockwork. Now I have clients worldwide!'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-emerald-900/10 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-green-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              What our successful
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
              trainers say
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Over 10,000 fitness professionals have already chosen FitPro Elite to grow their business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-4 sm:p-6 hover:border-emerald-500/50 transition-all duration-300 h-full">
                <div className="absolute top-4 right-4 text-emerald-500/20">
                  <Quote className="w-8 h-8" />
                </div>
                
                <div className="mb-4">
                  <h4 className="text-sm sm:text-base text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs sm:text-sm">{testimonial.role}</p>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{testimonial.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 p-4 sm:p-6 bg-gradient-to-r from-emerald-900/20 to-green-900/20 rounded-2xl border border-emerald-500/20">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white">10,000+</div>
              <div className="text-sm sm:text-base text-gray-400">Active Trainers</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-700"></div>
            <div>
              <div className="text-3xl font-bold text-white">4.9/5</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-gray-700"></div>
            <div>
              <div className="text-3xl font-bold text-white">98%</div>
              <div className="text-gray-400">Recommend to Colleagues</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;