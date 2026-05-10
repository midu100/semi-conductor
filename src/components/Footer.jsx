import React from 'react';
import { Cpu, Mail, MapPin, Phone, Briefcase, MessageCircle, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-gray-200 border-t border-brand-border pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="flex flex-col max-w-sm">
            <Link to="/" className="flex items-center gap-2 mb-4 cursor-pointer">
              <Cpu className="w-6 h-6 text-brand-black" />
              <span className="font-heading font-bold text-xl text-brand-black tracking-tight">BengalSemi</span>
            </Link>
            <p className="text-brand-gray-800 text-sm leading-relaxed mb-6">
              Powering Bangladesh's technological future. Bridging the gap between global standards and local innovation with state-of-the-art semiconductor manufacturing.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center border border-brand-border hover:border-brand-gray-800 hover:text-brand-black transition-colors text-brand-gray-800 shadow-sm">
                <Briefcase className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center border border-brand-border hover:border-brand-gray-800 hover:text-brand-black transition-colors text-brand-gray-800 shadow-sm">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center border border-brand-border hover:border-brand-gray-800 hover:text-brand-black transition-colors text-brand-gray-800 shadow-sm">
                <Code className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex flex-row flex-wrap gap-12 md:gap-24">
            <div className="flex flex-col gap-3">
              <h4 className="text-brand-black font-heading font-semibold text-sm uppercase tracking-wider mb-2">Company</h4>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">About Us</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Leadership</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Careers</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Investors</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Newsroom</a>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-brand-black font-heading font-semibold text-sm uppercase tracking-wider mb-2">Technology</h4>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Manufacturing</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Products</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">R&D Center</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Quality Control</a>
              <a href="#" className="text-brand-gray-800 hover:text-brand-blue transition-colors text-sm">Sustainability</a>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-brand-black font-heading font-semibold text-sm uppercase tracking-wider mb-2">Contact</h4>
              <div className="flex items-start gap-3 text-brand-gray-800 text-sm">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-brand-black" />
                <span>Bangabandhu Hi-Tech City,<br />Kaliakair, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-brand-gray-800 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-brand-black" />
                <span>+880 96XX XXXXXX</span>
              </div>
              <div className="flex items-center gap-3 text-brand-gray-800 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 text-brand-black" />
                <span>info@bengalsemi.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-gray-800 text-xs">© {new Date().getFullYear()} BengalSemi Corporation. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-brand-gray-800">
            <a href="#" className="hover:text-brand-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-black transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-black transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
