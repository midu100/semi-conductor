import React from 'react';
import { motion } from 'framer-motion';

const BetterTogether = () => {
  return (
    <section className="py-20 bg-brand-white" id="better-together">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <h2 className="text-4xl md:text-[44px] font-bold font-heading text-brand-black mb-12 tracking-tight">Better Together</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Main Wide Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 relative rounded-[32px] overflow-hidden bg-[#0b0f19] text-white min-h-[400px] flex flex-col justify-center p-12 md:p-16 group"
          >
            <div className="absolute right-0 top-0 bottom-0 w-1/2 md:w-3/5 z-0">
              <img 
                src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&q=80&w=1200" 
                alt="Invisible Impact" 
                className="w-full h-full object-cover object-right opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              {/* Fade gradient from black to transparent so text is readable */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/80 to-transparent"></div>
            </div>
            
            <div className="relative z-10 max-w-lg">
              <span className="text-sm font-medium text-gray-300 mb-4 block">Our Story</span>
              <h3 className="text-4xl md:text-5xl font-bold font-heading leading-tight mb-8">Making an invisible impact</h3>
              <button className="px-6 py-3 bg-white text-black font-bold rounded-full text-sm hover:bg-gray-200 transition-colors">
                Learn more
              </button>
            </div>
          </motion.div>

          {/* Sub Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative rounded-[32px] overflow-hidden bg-gray-200 text-white min-h-[360px] flex flex-col justify-end p-10 group"
          >
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                alt="Business Areas" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
            </div>
            
            <div className="relative z-10">
              <span className="text-sm font-medium text-gray-300 mb-2 block">Business Areas</span>
              <h3 className="text-2xl md:text-3xl font-bold font-heading leading-tight mb-6">Transforming the world through relentless innovation</h3>
              <button className="px-6 py-3 bg-white text-black font-bold rounded-full text-sm hover:bg-gray-200 transition-colors">
                Learn more
              </button>
            </div>
          </motion.div>

          {/* Sub Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative rounded-[32px] overflow-hidden bg-[#050505] text-white min-h-[360px] flex flex-col justify-center p-10 group"
          >
            <div className="absolute inset-0 z-0 opacity-60 flex items-center justify-end">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                alt="Locations Map" 
                className="w-full h-full object-cover object-right group-hover:scale-105 transition-transform duration-700 mix-blend-luminosity"
                style={{ filter: 'brightness(0.5) contrast(1.2)' }}
              />
            </div>
            
            <div className="relative z-10">
              <span className="text-sm font-medium text-gray-300 mb-2 block">Locations</span>
              <h3 className="text-3xl md:text-4xl font-bold font-heading leading-tight mb-8">Creating value across the world</h3>
              <button className="px-6 py-3 bg-white text-black font-bold rounded-full text-sm hover:bg-gray-200 transition-colors">
                Learn more
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BetterTogether;
