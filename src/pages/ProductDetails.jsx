import React from 'react';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  return (
    <div className="w-full bg-brand-white">
      {/* Product Hero */}
      <section className="pt-32 pb-20 px-6 bg-brand-gray-200 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-brand-blue font-semibold tracking-widest uppercase text-sm mb-4 block"
        >
          New Release
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold font-heading tracking-tight text-brand-black mb-6"
        >
          Bengal NPU-X1
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-brand-gray-800 max-w-2xl mx-auto mb-12"
        >
          The ultimate AI edge processor. Unprecedented efficiency meets raw neural processing power.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl mx-auto aspect-video rounded-3xl overflow-hidden bg-brand-white shadow-xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1518982540-4b67e5b20757?auto=format&fit=crop&q=80&w=1600" 
            alt="Bengal NPU-X1" 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Product Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-brand-black tracking-tight">Intelligence at the edge.</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-brand-gray-200 p-12 rounded-3xl flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-brand-black mb-4">5nm Architecture</h3>
            <p className="text-brand-gray-800 text-lg leading-relaxed">
              Built on our advanced 5-nanometer process node, delivering 40% more performance while consuming 30% less power compared to previous generations.
            </p>
          </div>
          <div className="bg-brand-dark p-12 rounded-3xl flex flex-col justify-center text-brand-white">
            <h3 className="text-2xl font-bold mb-4">15 TOPS Performance</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Achieve desktop-class neural network inference locally on IoT devices, ensuring privacy and zero-latency decision making.
            </p>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-24 px-6 bg-brand-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-black tracking-tight mb-10 text-center">Tech Specs</h2>
          
          <div className="bg-brand-white rounded-3xl overflow-hidden border border-brand-border">
            {[
              { label: "Core Architecture", value: "Bengal X-Core v2" },
              { label: "Manufacturing Process", value: "5nm EUV" },
              { label: "NPU Performance", value: "15 TOPS @ 2W" },
              { label: "Memory Interface", value: "LPDDR5x up to 4266 MHz" },
              { label: "Operating Temp", value: "-40°C to 105°C (Automotive Grade)" }
            ].map((spec, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row border-b border-brand-border last:border-0 p-6 sm:p-8 hover:bg-brand-gray-200 transition-colors">
                <span className="sm:w-1/3 font-semibold text-brand-black mb-2 sm:mb-0">{spec.label}</span>
                <span className="sm:w-2/3 text-brand-gray-800">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-brand-black tracking-tight mb-8">Ready to build the future?</h2>
        <div className="flex justify-center gap-4">
          <button className="px-8 py-4 bg-brand-black text-brand-white font-medium rounded-full hover:bg-brand-gray-800 transition-colors">
            Request Datasheet
          </button>
          <button className="px-8 py-4 bg-brand-gray-200 text-brand-black font-medium rounded-full hover:bg-gray-300 transition-colors">
            Contact Sales
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
