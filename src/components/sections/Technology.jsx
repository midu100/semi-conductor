import React from 'react';
import { motion } from 'framer-motion';

const Technology = () => {
  const steps = [
    { 
      title: "Wafer Fabrication", 
      desc: "Transforming raw silicon into flawless canvases for microscopic circuitry using extreme precision.",
      image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Lithography", 
      desc: "Printing billions of transistors with sub-nanometer EUV precision.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Etching & Doping", 
      desc: "Carving pathways and modifying electrical properties at the atomic scale.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
    },
    { 
      title: "Testing & QA", 
      desc: "Rigorous AI-driven stress testing ensuring zero-failure reliability for mission-critical chips.",
      image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-32 bg-[#050508] relative overflow-hidden" id="technology">
      {/* Background glow for eye-catching effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-[1440px] relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-blue font-bold tracking-widest uppercase mb-4 block"
            >
              Manufacturing Excellence
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold font-heading text-white tracking-tight"
            >
              Precision at every level.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-md"
          >
            Our manufacturing process combines advanced robotics, AI-driven quality control, and world-class cleanrooms to deliver perfection at the atomic scale.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group relative rounded-[32px] overflow-hidden h-[450px] cursor-pointer"
            >
              {/* Background Image with Hover Zoom */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/60 to-transparent group-hover:from-[#050508]/80 transition-all duration-500"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 h-full flex flex-col justify-end transform transition-transform duration-500 group-hover:-translate-y-4">
                <div className="w-12 h-12 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center text-white font-bold text-lg mb-6 group-hover:bg-brand-blue group-hover:border-brand-blue transition-colors duration-500">
                  0{idx + 1}
                </div>
                <h4 className="text-2xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
