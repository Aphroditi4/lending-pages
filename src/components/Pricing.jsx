import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(1);

  return (
    <section id="pricing" className="py-20 bg-black relative overflow-hidden min-h-screen">
      {/* Background photo - man training */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554344728-77cf90d9ed26?q=80&w=2070')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.2
        }}
      />
      
      {/* Lighter gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white mb-4">
            Pricing.
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-500">
            Dead simple. No BS.
          </p>
        </motion.div>

        {/* Unique pricing selector */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Price slider display */}
          <div className="mb-20">
            <div className="flex items-end justify-center gap-4 sm:gap-6 md:gap-8 mb-8">
              <motion.div
                animate={{ 
                  scale: selectedPlan === 0 ? 1.2 : 0.8,
                  opacity: selectedPlan === 0 ? 1 : 0.4
                }}
                className="text-center cursor-pointer"
                onClick={() => setSelectedPlan(0)}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white">$10</div>
                <div className="text-gray-600 text-sm mt-2">starter</div>
              </motion.div>

              <motion.div
                animate={{ 
                  scale: selectedPlan === 1 ? 1.2 : 0.8,
                  opacity: selectedPlan === 1 ? 1 : 0.4
                }}
                className="text-center cursor-pointer"
                onClick={() => setSelectedPlan(1)}
              >
                <div className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  $20
                </div>
                <div className="text-gray-400 text-sm mt-2">professional</div>
              </motion.div>

              <motion.div
                animate={{ 
                  scale: selectedPlan === 2 ? 1.2 : 0.8,
                  opacity: selectedPlan === 2 ? 1 : 0.4
                }}
                className="text-center cursor-pointer"
                onClick={() => setSelectedPlan(2)}
              >
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white">$?</div>
                <div className="text-gray-600 text-sm mt-2">enterprise</div>
              </motion.div>
            </div>

            {/* Interactive slider - desktop only */}
            <div className="hidden sm:block relative max-w-2xl mx-auto">
              <div className="relative h-2 bg-gray-900 rounded-full overflow-hidden">
                <motion.div
                  className="absolute h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
                  }}
                  animate={{ 
                    width: selectedPlan === 0 ? '16.66%' : selectedPlan === 1 ? '50%' : '83.33%',
                    x: selectedPlan === 0 ? '0%' : selectedPlan === 1 ? '0%' : '0%',
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 30,
                    mass: 1
                  }}
                />
                {/* Glow effect */}
                <motion.div
                  className="absolute h-full rounded-full bg-green-400/20 blur-xl"
                  animate={{ 
                    width: selectedPlan === 0 ? '16.66%' : selectedPlan === 1 ? '50%' : '83.33%',
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 30 
                  }}
                />
              </div>
              <div className="absolute w-full flex justify-between -top-3">
                {[0, 1, 2].map((i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPlan(i)}
                    className={`relative group ${i === 0 ? '-ml-4' : i === 2 ? '-mr-4' : ''}`}
                  >
                    <motion.div
                      animate={{
                        scale: selectedPlan >= i ? 1.3 : 1,
                        backgroundColor: selectedPlan >= i ? '#10b981' : '#1f2937',
                        borderColor: selectedPlan === i ? '#10b981' : '#000000'
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="w-8 h-8 rounded-full border-4 border-black"
                    />
                    {selectedPlan === i && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.5 }}
                        className="absolute inset-0 w-8 h-8 bg-green-500/40 rounded-full"
                      />
                    )}
                    {/* Plan label */}
                    <motion.div
                      animate={{ 
                        opacity: selectedPlan === i ? 1 : 0.5,
                        y: selectedPlan === i ? 5 : 0
                      }}
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                    >
                      <span className={`text-xs font-bold ${selectedPlan === i ? 'text-green-400' : 'text-gray-600'}`}>
                        {i === 0 ? '$10' : i === 1 ? '$20' : 'Custom'}
                      </span>
                    </motion.div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic content based on selection */}
          <motion.div
            key={selectedPlan}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center px-4 sm:px-0"
          >
            {/* Left side - Features */}
            <div>
              <h3 className="text-3xl font-bold text-white mb-8">
                {selectedPlan === 0 && "Just getting started"}
                {selectedPlan === 1 && "Ready to scale"}
                {selectedPlan === 2 && "Enterprise power"}
              </h3>

              <div className="space-y-4">
                {selectedPlan === 0 && (
                  <>
                    <Feature text="5 active clients" active />
                    <Feature text="Basic scheduling" active />
                    <Feature text="Workout templates" active />
                    <Feature text="Mobile access" active />
                    <Feature text="Video calls" active={false} />
                    <Feature text="Payment processing" active={false} />
                    <Feature text="Advanced analytics" active={false} />
                  </>
                )}
                {selectedPlan === 1 && (
                  <>
                    <Feature text="25 active clients" active />
                    <Feature text="Smart scheduling" active />
                    <Feature text="Custom workouts & meals" active />
                    <Feature text="Video consultations" active />
                    <Feature text="Payment processing" active />
                    <Feature text="Advanced analytics" active />
                    <Feature text="24/7 support" active />
                    <Feature text="API access" active={false} />
                  </>
                )}
                {selectedPlan === 2 && (
                  <>
                    <Feature text="Unlimited everything" active />
                    <Feature text="White label" active />
                    <Feature text="Custom integrations" active />
                    <Feature text="Dedicated manager" active />
                    <Feature text="API access" active />
                    <Feature text="Priority development" active />
                    <Feature text="SLA guarantee" active />
                    <Feature text="On-site training" active />
                  </>
                )}
              </div>
            </div>

            {/* Right side - CTA */}
            <div className="text-center md:text-left">
              <div className="inline-block">
                {selectedPlan === 2 ? (
                  <div>
                    <p className="text-gray-400 mb-4">
                      Let's build something amazing together
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-12 py-6 bg-white text-black font-bold text-xl rounded-2xl hover:bg-green-400 transition-colors"
                    >
                      TALK TO SALES →
                    </motion.button>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-400 mb-4">
                      No credit card. No BS. Just results.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-12 py-6 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-bold text-xl rounded-2xl hover:from-green-400 hover:to-emerald-400 transition-all"
                    >
                      START NOW →
                    </motion.button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Dynamic comparison grid */}
          <motion.div
            key={`compare-${selectedPlan}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-32 border-t border-gray-900 pt-16"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Quick compare</h3>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div></div>
              <div className={selectedPlan === 0 ? 'text-green-400' : 'text-gray-500'}>Starter</div>
              <div className={selectedPlan === 1 ? 'text-green-400' : 'text-gray-500'}>Professional</div>
              <div className={selectedPlan === 2 ? 'text-green-400' : 'text-gray-500'}>Enterprise</div>
              
              {[
                ['Clients', '5', '25', 'Unlimited'],
                ['Monthly cost', '$10', '$20', 'Custom'],
                ['Support', 'Community', '24/7', 'Dedicated'],
                ['Setup', 'Self-service', 'Assisted', 'White glove'],
                ['Analytics', 'Basic', 'Advanced', 'Custom reports'],
                ['Integrations', 'Limited', 'All available', 'Custom API'],
              ].map(([label, ...values], rowIndex) => (
                <React.Fragment key={`row-${rowIndex}`}>
                  <div className="text-gray-400 py-2 font-medium">{label}</div>
                  {values.map((value, i) => (
                    <motion.div 
                      key={`cell-${rowIndex}-${i}`} 
                      animate={{
                        color: i === selectedPlan ? '#10b981' : '#4b5563',
                        fontWeight: i === selectedPlan ? 700 : 400
                      }}
                      className="py-2"
                    >
                      {value}
                    </motion.div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Feature = ({ text, active }) => (
  <div className={`flex items-center gap-3 ${active ? 'opacity-100' : 'opacity-30'}`}>
    <div className={`w-1 h-8 ${active ? 'bg-green-500' : 'bg-gray-800'}`} />
    <span className={`${active ? 'text-white' : 'text-gray-600 line-through'}`}>
      {text}
    </span>
  </div>
);

export default Pricing;