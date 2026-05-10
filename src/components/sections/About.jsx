import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 bg-brand-gray-100" id="about">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 w-full relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-square max-w-xl rounded-full overflow-hidden bg-brand-gray-200 mx-auto"
            >
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200" 
                alt="Semiconductor wafer" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
          </div>
          
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-8 leading-tight tracking-tight"
            >
              Inspiring the world. <br />
              Creating the future.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-brand-gray-800 text-lg leading-relaxed mb-6"
            >
              As a global leader in advanced semiconductor technology, BengalSemi is committed to pushing the boundaries of what's possible. Our innovations in memory, foundry, and system LSI are the foundation for the next wave of technological breakthroughs.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex gap-4"
            >
              <button className="px-8 py-3 rounded-full border border-brand-black font-bold hover:bg-brand-black hover:text-white transition-colors">
                Corporate Overview
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
