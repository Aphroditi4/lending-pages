import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUp, Sparkles, MapPin, Mail, Shield, FileText, Cookie, RotateCcw } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy', icon: <Shield size={14} /> },
    { label: 'Terms of Service', href: '/terms-of-service', icon: <FileText size={14} /> },
    { label: 'Cookie Policy', href: '/cookie-policy', icon: <Cookie size={14} /> },
    { label: 'Returns Policy', href: '/returns-policy', icon: <RotateCcw size={14} /> },
  ];

  return (
    <footer className="relative bg-slate-950 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(250,204,21,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(250,204,21,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main footer content */}
        <div className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Logo and tagline */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-slate-950" />
              </div>
              <span className="text-3xl font-bold text-white">DesignPro</span>
            </div>

            <p className="text-lg text-slate-400 mb-12 font-light">
              Transforming spaces, inspiring creativity
            </p>

            {/* Minimal contact info */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
              <motion.a
                href="mailto:hello@designpro.com"
                className="group flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-4 h-4" />
                <span>hello@designpro.com</span>
              </motion.a>
              
              <div className="hidden sm:block w-1 h-1 bg-amber-400 rounded-full"></div>
              
              <motion.div
                className="group flex items-center gap-2 text-slate-400"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-4 h-4" />
                <span>Manchester, UK</span>
              </motion.div>
            </div>

            {/* Legal links section */}
            <div className="mb-12">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-amber-400/30"></div>
                <span className="text-xs text-slate-500 uppercase tracking-wider">Legal</span>
                <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-amber-400/30"></div>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-6">
                {legalLinks.map((item, index) => (
                  <React.Fragment key={item.label}>
                    <Link
                      to={item.href}
                      className="flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors group"
                    >
                      <span className="opacity-60 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                    {index < legalLinks.length - 1 && (
                      <span className="text-amber-400/30 hidden sm:inline">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Stylish divider */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-amber-400/50"></div>
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-amber-400/50"></div>
            </div>

            {/* Copyright with style */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm text-slate-500"
            >
              <p className="mb-4">
                © {currentYear} DesignPro. All rights reserved.
              </p>
              <div className="flex items-center justify-center gap-6 text-xs">
                <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">Privacy</Link>
                <span className="text-amber-400/50">•</span>
                <Link to="/terms-of-service" className="hover:text-amber-400 transition-colors">Terms</Link>
                <span className="text-amber-400/50">•</span>
                <Link to="/cookie-policy" className="hover:text-amber-400 transition-colors">Cookies</Link>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
      </div>

      {/* Scroll to top button with style */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center shadow-2xl hover:shadow-amber-400/25 transform hover:scale-110 transition-all group z-50"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileHover={{ y: -5 }}
      >
        <ArrowUp className="w-6 h-6 text-slate-950 group-hover:animate-bounce" />
      </motion.button>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default Footer;