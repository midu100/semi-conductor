import React from 'react';
import { motion } from 'framer-motion';

const InvestorRelations = () => {
  return (
    <section className="py-24 bg-brand-white" id="investors">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-brand-border pb-8">
          <h2 className="text-4xl font-bold font-heading text-brand-black tracking-tight">Investor Relations.</h2>
          <p className="text-brand-gray-800 text-lg">Transparent reporting and sustainable growth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {["Financial Highlights", "Annual Reports", "Partnerships", "Shareholder Info"].map((title, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <h4 className="text-xl font-bold text-brand-black mb-2">{title}</h4>
              <span className="text-sm font-medium text-brand-blue group-hover:underline">Explore &rarr;</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InvestorRelations;
