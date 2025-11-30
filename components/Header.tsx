
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-7xl mx-auto px-6 h-[80px] flex items-center justify-between z-40 relative">
      {/* Logo Area */}
      <div className="flex items-center">
        <div className="relative group cursor-pointer transform -rotate-2 hover:rotate-0 transition-transform duration-300">
            {/* Selection Box style logo */}
            <div className="border-[1.5px] border-blue-400 px-3 py-1 bg-white relative shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                {/* Selection handles */}
                <div className="absolute -top-1 -left-1 w-2 h-2 border border-blue-400 bg-white shadow-sm"></div>
                <div className="absolute -top-1 -right-1 w-2 h-2 border border-blue-400 bg-white shadow-sm"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 border border-blue-400 bg-white shadow-sm"></div>
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border border-blue-400 bg-white shadow-sm"></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full shadow-sm"></div> {/* Rotation handle illusion */}
                
                <span className="font-display font-black text-2xl tracking-tighter text-black relative z-10">
                    kree8
                </span>
            </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        {['Achievements', 'Our Work', 'Comparison', 'FAQs'].map((item) => (
            <a 
                key={item} 
                href="#" 
                className="relative hover:text-black transition-colors group"
            >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full shadow-[0_1px_2px_rgba(0,0,0,0.1)]"></span>
            </a>
        ))}
        
        <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all shadow-[0_4px_14px_0_rgba(0,0,0,0.39)] hover:shadow-[0_6px_20px_rgba(93,93,93,0.23)] hover:scale-105 active:scale-95 duration-300">
          Plans and Pricing
        </button>
      </nav>
      
      {/* Mobile Menu Icon (Placeholder) */}
      <div className="md:hidden">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
