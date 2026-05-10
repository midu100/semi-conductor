import React from 'react';
import { motion } from 'framer-motion';

const Careers = () => {
  const jobs = [
    { title: "Senior VLSI Design Engineer", dept: "Engineering" },
    { title: "Cleanroom Equipment Technician", dept: "Manufacturing" },
    { title: "AI Algorithm Researcher", dept: "R&D" }
  ];

  return (
    <section className="py-24 bg-brand-gray-200" id="careers">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-bold font-heading text-brand-black mb-6 tracking-tight">Join the revolution.</h2>
            <p className="text-brand-gray-800 text-lg mb-8 max-w-md">
              We are looking for brilliant minds to join Bangladesh's first semiconductor company. Build the future with us.
            </p>
            <button className="px-6 py-3 bg-brand-black text-brand-white font-medium rounded-full hover:bg-brand-gray-800 transition-colors">
              View All Openings
            </button>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            {jobs.map((job, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-brand-white p-6 rounded-2xl flex items-center justify-between border border-brand-border hover:shadow-md transition-shadow cursor-pointer"
              >
                <div>
                  <h4 className="text-lg font-bold text-brand-black mb-1">{job.title}</h4>
                  <span className="text-sm text-brand-gray-800">{job.dept} • Gazipur, BD</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-gray-200 flex items-center justify-center text-brand-black group-hover:bg-brand-black group-hover:text-brand-white transition-colors">
                  &rarr;
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
