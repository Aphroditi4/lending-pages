import { motion } from 'framer-motion';
import { Dumbbell, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-900">
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-12">
          {/* Brand & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <Dumbbell className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                FitPro Elite
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm">
              The all-in-one platform for fitness professionals. Transform your training business with smart tools and automation.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/#home" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/#features" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/#testimonials" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-white font-semibold mb-4 text-sm sm:text-base">Contact Us</h3>
            <div className="space-y-3">
              <a href="mailto:support@fitproelite.com" className="flex items-start gap-3 text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm break-all">
                <Mail className="w-4 h-4 mt-0.5" />
                support@fitproelite.com
              </a>
              <a href="tel:+441612345678" className="flex items-start gap-3 text-gray-400 hover:text-green-400 transition-colors text-xs sm:text-sm">
                <Phone className="w-4 h-4 mt-0.5" />
                +44 161 234 5678
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 mt-0.5" />
                <div>
                  <p>Office 12 Initial Business Centre</p>
                  <p>Wilson Business Park, Manchester</p>
                  <p>M40 8WN, United Kingdom</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="pt-8 border-t border-gray-900"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
              © 2024 FitPro Elite. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
              <Link to="/legal/terms" className="text-gray-400 hover:text-green-400 transition-colors">
                Terms
              </Link>
              <Link to="/legal/privacy" className="text-gray-400 hover:text-green-400 transition-colors">
                Privacy
              </Link>
              <Link to="/legal/cookies" className="text-gray-400 hover:text-green-400 transition-colors">
                Cookie
              </Link>
              <Link to="/legal/return" className="text-gray-400 hover:text-green-400 transition-colors">
                Return Policies
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;