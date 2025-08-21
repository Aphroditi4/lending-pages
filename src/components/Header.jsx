import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Dumbbell, ChevronDown, FileText, Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const dropdownItems = [
    {
      category: 'Legal',
      icon: Shield,
      items: [
        { name: 'Terms', href: '/legal/terms' },
        { name: 'Privacy', href: '/legal/privacy' },
        { name: 'Cookie', href: '/legal/cookies' },
        { name: 'Return Policies', href: '/legal/return' }
      ]
    }
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full top-0 z-50 bg-black/95 backdrop-blur-md border-b border-green-900/30"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {location.pathname === '/' ? (
            <motion.a
              href="#home"
              className="flex items-center space-x-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Dumbbell className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                FitPro Elite
              </span>
            </motion.a>
          ) : (
            <Link to="/">
              <motion.div 
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <Dumbbell className="w-6 h-6 sm:w-8 sm:h-8 text-green-500" />
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
                  FitPro Elite
                </span>
              </motion.div>
            </Link>
          )}

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              location.pathname === '/' ? (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-green-400 transition-colors relative group"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ) : (
                <Link
                  key={item.name}
                  to={`/${item.href}`}
                  className="text-gray-300 hover:text-green-400 transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
              )
            ))}
            
            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                onMouseEnter={() => setIsDropdownOpen(true)}
                className="flex items-center gap-1 text-gray-300 hover:text-green-400 transition-colors"
              >
                Resources
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                  className="absolute top-full mt-2 w-64 bg-gray-900/95 backdrop-blur-sm border border-gray-800 rounded-2xl shadow-xl overflow-hidden"
                >
                  {dropdownItems.map((section, idx) => (
                    <div key={idx} className="p-4 border-b border-gray-800 last:border-0">
                      <div className="flex items-center gap-2 text-green-400 text-xs font-semibold uppercase mb-2">
                        <section.icon className="w-4 h-4" />
                        {section.category}
                      </div>
                      {section.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className="block py-2 px-3 -mx-3 text-gray-300 hover:text-white hover:bg-green-900/30 rounded-lg transition-all"
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </nav>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-shadow"
          >
            Start Free Trial
          </motion.a>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-gray-300 hover:text-green-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 block w-full px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold text-center"
            >
              Start Free Trial
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;