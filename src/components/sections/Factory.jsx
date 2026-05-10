import React from 'react';
import { motion } from 'framer-motion';

const Factory = () => {
  return (
    <section className="bg-brand-black text-brand-white py-32" id="factory">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-8 tracking-tight">State-of-the-art <br/> Manufacturing</h2>
            <p className="text-brand-gray-200 text-lg mb-10 max-w-lg leading-relaxed">
              Our 500,000 sq ft smart facility operates 24/7 with 99.9% automation. Engineered for sustainability, it utilizes AI-driven logistics and 100% renewable energy to power the cleanrooms of tomorrow.
            </p>
            <button className="px-8 py-3 rounded-full border border-brand-white font-bold hover:bg-brand-white hover:text-brand-black transition-colors">
              Explore Facility
            </button>
          </div>

          <div className="flex-1 w-full">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-video w-full overflow-hidden rounded-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1565153907400-7e01a9ab25f3?auto=format&fit=crop&q=80&w=1200" 
                alt="Factory" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Factory;
