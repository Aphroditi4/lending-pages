import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronDown,
  Home,
  Briefcase,
  Sparkles,
  DollarSign,
  MessageSquare,
  Mail,
  Shield,
  FileText,
  Cookie,
  RotateCcw,
  ScrollText
} from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLegalDropdownOpen, setIsLegalDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on a legal page (not home page)
  const isLegalPage = location.pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Set initial scroll state for legal pages
    if (isLegalPage) {
      setIsScrolled(true);
    } else {
      handleScroll();
    }
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLegalPage]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsLegalDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { label: 'Services', href: '/#services' },
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Testimonials', href: '/#testimonials' },
    { label: 'Contact', href: '/#contact' },
  ];

  const legalItems = [
    { label: 'Privacy Policy', href: '/privacy-policy', icon: <Shield size={14} /> },
    { label: 'Terms of Service', href: '/terms-of-service', icon: <FileText size={14} /> },
    { label: 'Cookie Policy', href: '/cookie-policy', icon: <Cookie size={14} /> },
    { label: 'Returns Policy', href: '/returns-policy', icon: <RotateCcw size={14} /> },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${
        (isScrolled || isLegalPage) ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-black/20 backdrop-blur-sm'
      }`}
      style={{
        width: '100%',
        position: 'fixed'
      }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center transition-transform group-hover:scale-110`}>
              <Home size={18} className="text-slate-950" />
            </div>
            <span className={`text-xl sm:text-2xl font-bold ${(isScrolled || isLegalPage) ? 'text-slate-900' : 'text-white'}`}>
              DesignPro
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`transition-all hover:scale-105 ${
                  (isScrolled || isLegalPage) 
                    ? 'text-slate-700 hover:text-amber-600' 
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Legal Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLegalDropdownOpen(!isLegalDropdownOpen)}
                className={`flex items-center gap-1.5 transition-all hover:scale-105 ${
                  (isScrolled || isLegalPage) 
                    ? 'text-slate-700 hover:text-amber-600' 
                    : 'text-white/90 hover:text-white'
                }`}
              >
                <ScrollText size={16} className="opacity-60" />
                <span>Legal</span>
                <ChevronDown 
                  size={14} 
                  className={`transition-transform ${isLegalDropdownOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {isLegalDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full mt-2 right-0 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden"
                  >
                    {legalItems.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        className="flex items-center gap-2 px-4 py-3 text-slate-700 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                        onClick={() => setIsLegalDropdownOpen(false)}
                      >
                        {item.icon}
                        <span className="text-sm">{item.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md transition-all duration-300 fixed right-4 sm:right-6 ${
              (isScrolled || isLegalPage) 
                ? 'bg-transparent hover:bg-slate-100' 
                : 'bg-black/30 backdrop-blur-sm hover:bg-black/40'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
            style={{ 
              position: 'fixed',
              top: '16px',
              zIndex: 210,
              right: '16px'
            }}
          >
            {isMobileMenuOpen ? 
              <X 
                size={24} 
                className={`${(isScrolled || isLegalPage) ? 'text-slate-900' : 'text-white'} drop-shadow-2xl`} 
                strokeWidth={2.5} 
                style={{ 
                  filter: (isScrolled || isLegalPage) ? 'none' : 'drop-shadow(0 0 8px rgba(0,0,0,0.8))'
                }}
              /> : 
              <Menu 
                size={24} 
                className={`${(isScrolled || isLegalPage) ? 'text-slate-900' : 'text-white'} drop-shadow-2xl`} 
                strokeWidth={2.5}
                style={{ 
                  filter: (isScrolled || isLegalPage) ? 'none' : 'drop-shadow(0 0 8px rgba(0,0,0,0.8))'
                }}
              />
            }
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden fixed top-16 sm:top-20 left-0 right-0 bg-white shadow-lg"
              style={{ 
                position: 'fixed',
                width: '100%',
                zIndex: 190 
              }}
            >
              <div className="flex flex-col p-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="text-slate-700 hover:text-amber-600 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                
                {/* Legal Section in Mobile */}
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Legal</p>
                  {legalItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="flex items-center gap-2 text-slate-700 hover:text-amber-600 transition-colors py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="opacity-60">{item.icon}</span>
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;