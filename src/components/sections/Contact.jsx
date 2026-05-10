import React from 'react';

const Contact = () => {
  return (
    <section className="py-32 bg-brand-gray-100" id="contact">
      <div className="container mx-auto px-6 max-w-[1440px] text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-6 tracking-tight">Need Support?</h2>
        <p className="text-brand-gray-800 text-xl mb-12 max-w-2xl mx-auto">
          From product inquiries to technical documentation, our global support team is here to assist you.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-brand-black text-brand-white font-bold rounded-full hover:bg-brand-gray-800 transition-colors">
            Contact Sales
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-brand-white text-brand-black font-bold rounded-full border border-brand-border hover:bg-brand-gray-200 transition-colors">
            Technical Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
