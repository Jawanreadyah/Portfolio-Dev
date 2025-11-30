import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Features from './Features';
import Testimonials from './Testimonials';
import Achievements from './Achievements';
import WorkShowcase from './WorkShowcase';
import Footer from './Footer';
import FloatingDock from './FloatingDock';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-[#F8F9FA] text-gray-900 pb-32">
      {/* Background Grid Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none grid-pattern opacity-60" />
      
      {/* Dashed Layout Lines - Centered to match content */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center">
        <div className="w-full max-w-7xl border-x border-dashed border-gray-300/50 h-full relative">
            {/* Optional inner columns for visual grid alignment */}
            <div className="absolute left-1/3 top-0 bottom-0 w-px border-l border-dashed border-gray-300/50 hidden lg:block"></div>
            <div className="absolute right-1/3 top-0 bottom-0 w-px border-l border-dashed border-gray-300/50 hidden lg:block"></div>
        </div>
      </div>
      
      {/* Horizontal Line - Below Header */}
      <div className="fixed top-[80px] left-0 right-0 h-px border-t border-dashed border-gray-300 z-0 opacity-50 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col w-full">
        <Header />
        <main className="flex flex-col w-full">
          <Hero />
          <Features />
          <Testimonials />
          <Achievements />
          <WorkShowcase />
          <Footer />
        </main>
      </div>

      <FloatingDock />
    </div>
  );
};

export default Home;