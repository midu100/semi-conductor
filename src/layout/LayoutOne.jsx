import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToHash from '../components/ScrollToHash';

const LayoutOne = () => {
  return (
    <div className="flex flex-col min-h-screen bg-brand-white text-brand-gray-900 overflow-hidden relative">
      <ScrollToHash />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default LayoutOne;
