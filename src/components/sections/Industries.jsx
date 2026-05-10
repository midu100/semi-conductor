import React from 'react';
import { motion } from 'framer-motion';

const Industries = () => {
  const industries = ["Telecommunications", "Automotive", "Consumer Electronics", "Healthcare", "Industrial Automation", "Defense", "Energy"];

  return (
    <section className="py-24 bg-brand-white" id="industries">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-heading text-brand-black tracking-tight mb-4">Empowering every sector.</h2>
          <p className="text-brand-gray-800 text-lg">Our microelectronics are the silent engines powering critical global infrastructure.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((name, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="px-6 py-3 rounded-full border border-brand-border text-brand-gray-900 font-medium hover:border-brand-black transition-colors cursor-default"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
