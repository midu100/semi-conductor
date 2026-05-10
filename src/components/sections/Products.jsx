import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Products = () => {
  const products = [
    {
      title: "Exynos Auto",
      tag: "Automotive",
      desc: "Driving the future of mobility with unparalleled infotainment and ADAS processing.",
      image: "https://images.unsplash.com/photo-1518982540-4b67e5b20757?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "ISOCELL Sensors",
      tag: "Image Sensor",
      desc: "Capturing life's moments with ultra-high resolution and dynamic range.",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "LPDDR5X",
      tag: "Mobile Memory",
      desc: "Maximum speed and power efficiency for premium smartphones and AI edge devices.",
      image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-24 bg-brand-white" id="products">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-brand-black tracking-tight mb-4">Leading the industry.</h2>
          <p className="text-brand-gray-800 text-lg">Discover our diverse portfolio of semiconductor solutions designed to elevate every experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group cursor-pointer flex flex-col bg-brand-gray-100 rounded-3xl overflow-hidden samsung-shadow hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-gray-200">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gray-800 mb-2">{product.tag}</span>
                <h4 className="text-2xl font-bold text-brand-black mb-3">{product.title}</h4>
                <p className="text-brand-gray-800 text-sm leading-relaxed mb-6 flex-grow">{product.desc}</p>
                
                <Link to="/products" className="inline-flex items-center gap-1 text-sm font-bold text-brand-black group-hover:text-brand-blue transition-colors">
                  Learn more <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/products" className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-brand-black text-brand-black font-bold hover:bg-brand-black hover:text-white transition-colors">
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
