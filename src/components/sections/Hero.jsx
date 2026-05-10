import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      tag: "Memory",
      title: "Unlock the next level of data performance",
      desc: "Experience unprecedented speed and efficiency with our new generation LPDDR5X memory solutions.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2000",
      theme: "dark"
    },
    {
      id: 2,
      tag: "Foundry",
      title: "Powering innovations of tomorrow",
      desc: "Our 3nm GAA process technology enables the creation of smaller, faster, and more power-efficient chips.",
      image: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=2000",
      theme: "light"
    },
    {
      id: 3,
      tag: "Processors",
      title: "Intelligence at the core",
      desc: "NPU-integrated processors designed to bring desktop-class AI capabilities to mobile devices.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000",
      theme: "dark"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[100svh] w-full bg-brand-black overflow-hidden" id="hero">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <img 
            src={slides[currentSlide].image} 
            alt={slides[currentSlide].title} 
            className="w-full h-full object-cover scale-105"
            style={{ animation: 'slowZoom 10s linear infinite alternate' }}
          />
          {/* Overlay for readability */}
          <div className={`absolute inset-0 ${slides[currentSlide].theme === 'dark' ? 'bg-black/50' : 'bg-white/30'}`}></div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center">
            <div className="container mx-auto px-6 max-w-[1440px]">
              <div className="max-w-3xl">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`inline-block mb-4 font-bold uppercase tracking-wider text-sm ${slides[currentSlide].theme === 'dark' ? 'text-white' : 'text-brand-black'}`}
                >
                  {slides[currentSlide].tag}
                </motion.span>
                
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className={`text-5xl md:text-7xl font-bold font-heading leading-tight tracking-tight mb-6 ${slides[currentSlide].theme === 'dark' ? 'text-white' : 'text-brand-black'}`}
                >
                  {slides[currentSlide].title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className={`text-lg md:text-2xl mb-10 ${slides[currentSlide].theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}
                >
                  {slides[currentSlide].desc}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <button className={`px-8 py-4 rounded-full font-bold text-sm transition-all flex items-center gap-2 group ${
                    slides[currentSlide].theme === 'dark' 
                      ? 'bg-white text-brand-black hover:bg-gray-200' 
                      : 'bg-brand-black text-white hover:bg-gray-800'
                  }`}>
                    Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-10 left-0 right-0 z-20">
        <div className="container mx-auto px-6 max-w-[1440px] flex items-center gap-4">
          <div className="flex gap-2">
            <button onClick={prevSlide} className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${slides[currentSlide].theme === 'dark' ? 'border-white/30 text-white hover:bg-white/10' : 'border-black/30 text-black hover:bg-black/10'}`}>
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextSlide} className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${slides[currentSlide].theme === 'dark' ? 'border-white/30 text-white hover:bg-white/10' : 'border-black/30 text-black hover:bg-black/10'}`}>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            {slides.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentSlide === idx 
                    ? (slides[currentSlide].theme === 'dark' ? 'bg-white scale-125' : 'bg-black scale-125') 
                    : (slides[currentSlide].theme === 'dark' ? 'bg-white/30' : 'bg-black/30')
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slowZoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}} />
    </section>
  );
};

export default Hero;
