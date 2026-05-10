import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Innovation = () => {
  const featuredNews = { 
    tag: "Press Release", 
    date: "Oct 24, 2024", 
    title: "BengalSemi Unveils Industry's First 32Gb DDR5 Memory",
    desc: "A monumental leap in high-capacity server memory, enabling next-generation AI data centers to process information 40% faster.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200"
  };

  const otherNews = [
    { 
      tag: "Tech Blog", 
      date: "Sep 15, 2024", 
      title: "How 3nm GAA Architecture is Redefining Mobile Performance",
      image: "https://images.unsplash.com/photo-1518982540-4b67e5b20757?auto=format&fit=crop&q=80&w=800"
    },
    { 
      tag: "Corporate", 
      date: "Aug 02, 2024", 
      title: "BengalSemi Announces New Global R&D Hub in Dhaka",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-32 bg-brand-white" id="innovation">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-brand-border pb-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold font-heading text-brand-black tracking-tight"
            >
              Insights & News
            </motion.h2>
          </div>
          <button className="flex items-center gap-2 text-brand-black font-bold hover:text-brand-blue transition-colors group">
            View All News <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Featured Large Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-[32px] overflow-hidden aspect-square md:aspect-auto md:h-[600px] cursor-pointer"
          >
            <div className="absolute inset-0 z-0">
              <img 
                src={featuredNews.image} 
                alt={featuredNews.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-[#050508]/40 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-10 h-full flex flex-col justify-end">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-4 py-1.5 bg-brand-blue text-white text-xs font-bold uppercase tracking-widest rounded-full">
                  {featuredNews.tag}
                </span>
                <span className="text-sm font-medium text-gray-300">{featuredNews.date}</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-brand-blue transition-colors">
                {featuredNews.title}
              </h3>
              <p className="text-gray-300 text-lg line-clamp-2">{featuredNews.desc}</p>
            </div>
          </motion.div>

          {/* Stacked Smaller Cards */}
          <div className="flex flex-col gap-6">
            {otherNews.map((news, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative rounded-[32px] overflow-hidden h-[288px] cursor-pointer bg-brand-gray-100"
              >
                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60"></div>
                </div>

                <div className="relative z-10 p-10 h-full flex flex-col justify-center transition-colors duration-500 group-hover:text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-gray-500 group-hover:text-gray-300 transition-colors">
                      {news.tag}
                    </span>
                    <span className="text-sm font-medium text-brand-gray-500 group-hover:text-gray-400 transition-colors">
                      {news.date}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-brand-black group-hover:text-white transition-colors leading-tight">
                    {news.title}
                  </h3>
                  
                  {/* Hover Arrow */}
                  <div className="absolute bottom-10 right-10 w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Innovation;
