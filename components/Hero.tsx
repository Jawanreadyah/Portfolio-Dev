
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const phrases = ['For SaaS Leaders', 'For Startups', 'For Visionaries', 'For Enterprises'];

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const speed = isDeleting ? 50 : 100;
    const pauseTime = 2000; // Time to wait before deleting

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setText(currentPhrase.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex]);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-20 text-center flex flex-col items-center justify-center min-h-[60vh]">
      
      {/* Status Badge */}
      <div className="inline-flex items-center gap-2 bg-white/80 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-700 mb-8 shadow-[0_8px_16px_-6px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-all hover:shadow-[0_12px_20px_-8px_rgba(0,0,0,0.15)]">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
        Available for New Projects
      </div>

      {/* Main Headline */}
      <h1 className="font-display text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.9] text-black uppercase tracking-tight mb-8 relative z-10 flex flex-col items-center drop-shadow-sm">
        <span className="mb-2">A Dedicated Design Team</span>
        
        {/* Selection Box Container */}
        <div className="relative inline-block mx-2 mt-2 h-[1.1em] min-w-[300px] md:min-w-[500px]"> {/* Fixed height/width to prevent layout shift */}
           
           {/* Dynamic Text */}
           <span className="relative z-10 px-2 inline-flex items-center">
             {text}
             <span className="ml-1 w-1 h-[0.8em] bg-blue-500 animate-pulse"></span>
           </span>
           
           {/* The Blue Selection Box Overlay */}
           <div className="absolute -inset-1 border-2 border-[#3b82f6] z-20 pointer-events-none shadow-[0_4px_20px_rgba(59,130,246,0.15)]">
              {/* Corner Handles */}
              <div className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              
              {/* Midpoint Handles */}
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border border-[#3b82f6] shadow-sm"></div>
           </div>
        </div>
      </h1>

      {/* Subheadline */}
      <p className="text-lg md:text-xl text-gray-700 max-w-xl mx-auto mb-10 font-medium drop-shadow-sm">
        We don't just design, we solve your brand's biggest challenges
      </p>

      {/* CTA Button */}
      <button className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-black transition-all shadow-[0_20px_40px_-12px_rgba(0,0,0,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] hover:-translate-y-1 active:scale-95 duration-300">
        View Plans and Pricing
      </button>

    </div>
  );
};

export default Hero;
