import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TabbedHighlights = () => {
  const [activeTab, setActiveTab] = useState('Featured Products');

  const tabs = ['Latest News', 'Discover Applications', 'Featured Products'];

  const productsData = [
    {
      title: "Redefining performance\nRedefining efficiency",
      tag: "HBM4",
      image: "https://images.unsplash.com/photo-1518982540-4b67e5b20757?auto=format&fit=crop&q=80&w=800",
      darkText: false
    },
    {
      title: "Built to scale\nwith the next wave of AI systems",
      tag: "PM1763",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
      darkText: false
    },
    {
      title: "LPDDR efficiency\nin a modular server form factor",
      tag: "SOCAMM2",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      darkText: false
    },
    {
      title: "Express the exceptional",
      tag: "Exynos 2600",
      image: "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&q=80&w=800",
      darkText: false
    },
    {
      title: "Optimized AI\nRight on your device",
      tag: "Exynos 1680",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
      darkText: false
    },
    {
      title: "New pixel pinnacle",
      tag: "ISOCELL HP5",
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800",
      darkText: false
    }
  ];

  const applicationsData = [
    {
      title: "Empowering intelligence everywhere",
      tag: "AI",
      image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&q=80&w=800",
      darkText: true
    },
    {
      title: "Accelerating performance and reliability",
      tag: "Server",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
      darkText: true
    },
    {
      title: "Revolutionizing the road ahead",
      tag: "Automotive",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?auto=format&fit=crop&q=80&w=800",
      darkText: true
    }
  ];

  return (
    <section className="py-20 bg-[#f4f4f4]" id="highlights">
      <div className="container mx-auto px-6 max-w-[1440px]">
        
        {/* Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-12 border-b border-gray-300 pb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-bold transition-colors ${
                activeTab === tab 
                  ? 'bg-brand-black text-white' 
                  : 'bg-transparent text-gray-500 hover:text-brand-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'Featured Products' && (
            <motion.div 
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {productsData.map((item, idx) => (
                <div key={idx} className="relative rounded-[32px] overflow-hidden bg-[#0c0c14] aspect-[4/4] md:aspect-[4/4.5] group cursor-pointer">
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/60"></div>
                  </div>
                  <div className="relative z-10 p-10 flex flex-col h-full">
                    <span className="text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">{item.tag}</span>
                    <h3 className="text-2xl md:text-3xl font-bold font-heading text-white whitespace-pre-line">{item.title}</h3>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'Discover Applications' && (
            <motion.div 
              key="applications"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {applicationsData.map((item, idx) => (
                <div key={idx} className="relative rounded-[32px] overflow-hidden bg-white aspect-[4/4] group cursor-pointer border border-gray-200">
                  <div className="h-[60%] w-full overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8 h-[40%] flex flex-col justify-start">
                    <span className="text-sm font-bold text-gray-500 mb-2">{item.tag}</span>
                    <h3 className="text-2xl font-bold font-heading text-brand-black">{item.title}</h3>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'Latest News' && (
            <motion.div 
              key="news"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
               <div className="relative rounded-[32px] overflow-hidden bg-white aspect-[16/9] group cursor-pointer border border-gray-200 p-8 flex flex-col justify-end">
                  <div className="absolute top-0 left-0 w-full h-[60%]">
                     <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-bold text-gray-500 mb-2 z-10">Tech Blog</span>
                  <h3 className="text-2xl md:text-3xl font-bold font-heading text-brand-black z-10">BengalSemi Foundry 4nm FinFET: Scaling Built on Maturity</h3>
               </div>
               <div className="relative rounded-[32px] overflow-hidden bg-white aspect-[16/9] group cursor-pointer border border-gray-200 p-8 flex flex-col justify-end">
                  <div className="absolute top-0 left-0 w-full h-[60%]">
                     <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-bold text-gray-500 mb-2 z-10">Tech Blog</span>
                  <h3 className="text-2xl md:text-3xl font-bold font-heading text-brand-black z-10">Breaking the Memory Wall with BengalSemi CMM-D for Next-Generation Infrastructure</h3>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default TabbedHighlights;
