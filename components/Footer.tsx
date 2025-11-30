
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full px-4 md:px-6 mb-8 relative z-10">
      <div className="bg-black rounded-[48px] p-8 md:p-16 lg:p-20 text-white overflow-hidden relative shadow-[0_25px_60px_-12px_rgba(0,0,0,0.4)]">
        
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20 mb-24 relative z-10">
          
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl md:text-7xl lg:text-[7rem] uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-md">
              Ready to <span className="text-white">Scale</span><br/>Your Brand?
            </h2>
            <p className="text-xl text-gray-400 max-w-lg leading-relaxed font-medium">
              We help ambitious businesses build products that people love. Let's create something extraordinary together.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end justify-between gap-10">
             <button className="group relative px-8 py-5 bg-white text-black rounded-full text-lg font-bold flex items-center gap-4 hover:scale-105 transition-all duration-300 shadow-[0_15px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_20px_40px_rgba(255,255,255,0.25)]">
                Book a 15 min call
                <div className="w-8 h-8 bg-black rounded-full text-white flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-300 shadow-md">
                    <ArrowUpRight size={18} />
                </div>
             </button>
             
             <div className="flex flex-col lg:items-end gap-1">
                <span className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">Contact Us</span>
                <a href="mailto:hello@kree8.design" className="text-2xl md:text-3xl font-display tracking-tight hover:text-gray-300 transition-colors border-b border-white/20 pb-1">
                    hello@kree8.design
                </a>
             </div>
          </div>

        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 border-t border-white/10 pt-16 mb-20 relative z-10">
           
           {/* Navigation */}
           <div className="md:col-span-3 flex flex-col gap-5">
              <h4 className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Navigation</h4>
              {['Work', 'Services', 'Process', 'About', 'Contact'].map(item => (
                  <a key={item} href="#" className="text-lg font-medium text-gray-300 hover:text-white transition-colors hover:translate-x-2 duration-300 inline-block drop-shadow-sm">{item}</a>
              ))}
           </div>
           
           {/* Socials */}
           <div className="md:col-span-3 flex flex-col gap-5">
              <h4 className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-1">Socials</h4>
              {['Twitter / X', 'Instagram', 'LinkedIn', 'Behance'].map(item => (
                  <a key={item} href="#" className="text-lg font-medium text-gray-300 hover:text-white transition-colors hover:translate-x-2 duration-300 inline-block drop-shadow-sm">{item}</a>
              ))}
           </div>

           {/* Newsletter */}
           <div className="col-span-2 md:col-span-6 md:pl-10">
                <h4 className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-6">Stay Updated</h4>
                <div className="flex items-center gap-2 bg-white/5 p-2 rounded-full border border-white/10 max-w-xl group focus-within:border-white/30 transition-colors shadow-inner">
                    <input type="email" placeholder="Enter your email address" className="bg-transparent text-white px-6 py-3 w-full outline-none placeholder:text-gray-600 font-medium" />
                    <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors shrink-0 shadow-lg">
                        Subscribe
                    </button>
                </div>
                <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                    Join 4,000+ founders getting our weekly insights on design and scaling.
                </p>
           </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-600 font-medium relative z-10">
             <p>© 2024 Kree8 Design Agency. All rights reserved.</p>
             <div className="flex gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
             </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
