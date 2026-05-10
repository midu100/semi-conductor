import React from 'react';
import Hero from '../components/sections/Hero';
import BetterTogether from '../components/sections/BetterTogether';
import TabbedHighlights from '../components/sections/TabbedHighlights';
import About from '../components/sections/About';
import Technology from '../components/sections/Technology';
import Products from '../components/sections/Products';
import Innovation from '../components/sections/Innovation';
import Industries from '../components/sections/Industries';
import Factory from '../components/sections/Factory';
import InvestorRelations from '../components/sections/InvestorRelations';
import Careers from '../components/sections/Careers';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <BetterTogether />
      <TabbedHighlights />
      <About />
      <Technology />
      <Products />
      <Innovation />
      <Industries />
      <Factory />
      <InvestorRelations />
      <Careers />
      <Contact />
    </div>
  );
};

export default Home;
