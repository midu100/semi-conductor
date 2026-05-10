import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Globe, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Products', href: '/#products' },
    { name: 'Foundry', href: '/#technology' },
    { name: 'Insights', href: '/#innovation' },
    { name: 'Support', href: '/#contact' },
    { name: 'About Us', href: '/#about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-white border-b border-brand-border' : 'bg-brand-white border-b border-brand-border'
      }`}
    >
      <div className="px-6 w-full max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 cursor-pointer">
            <span className="font-heading font-black text-xl tracking-tighter text-brand-black">BENGAL</span>
            <span className="font-heading text-xl text-brand-gray-800 font-light tracking-tight">Semiconductor</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center h-full">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="h-full flex items-center px-6 text-[15px] font-bold text-brand-black hover:text-brand-blue transition-colors border-b-2 border-transparent hover:border-brand-blue"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Icons Right */}
          <div className="hidden lg:flex items-center gap-6">
            <button className="text-brand-black hover:text-brand-blue transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-brand-black hover:text-brand-blue transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            <button className="text-brand-black hover:text-brand-blue transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-4">
            <button className="text-brand-black">
              <Search className="w-5 h-5" />
            </button>
            <button
              className="text-brand-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-brand-white border-b border-brand-border overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-brand-black py-3 border-b border-brand-border/50 hover:text-brand-blue"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
