
import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, ArrowRight, TrendingUp } from 'lucide-react';

const Achievements: React.FC = () => {
  return (
    <section className="w-full relative z-10 py-24 bg-transparent">
        
        <div className="max-w-7xl mx-auto px-6 mt-12">
            
            {/* Quote Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center justify-center text-center mb-24"
            >
                <div className="relative group cursor-pointer">
                    <div className="absolute inset-0 bg-blue-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=faces" 
                        alt="Marty" 
                        className="w-20 h-20 rounded-full object-cover grayscale mb-6 border-4 border-white shadow-[0_8px_25px_rgba(0,0,0,0.15)] relative z-10"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-1.5 rounded-full shadow-lg z-20 ring-4 ring-white">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    </div>
                </div>
                <h3 className="text-2xl md:text-3xl text-gray-400 max-w-2xl font-medium leading-relaxed drop-shadow-sm">
                    Brand is not what you say,<br/>It is what they say.
                </h3>
                <p className="mt-4 text-sm text-blue-500 font-bold tracking-wider uppercase drop-shadow-sm">- Marty Neumeier</p>
            </motion.div>

            {/* Headline Section */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center mb-24 relative"
            >
                 <h2 className="font-display text-5xl md:text-7xl text-black uppercase tracking-tight relative inline-block drop-shadow-sm">
                    Our Achievement
                    {/* Tooltip Badge */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 6 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="absolute -top-6 -right-20 bg-black text-white text-[10px] font-bold px-4 py-2 rounded-full shadow-[0_10px_20px_-5px_rgba(0,0,0,0.4)] z-20 hidden md:block"
                    >
                        and they say what they see!
                        <div className="absolute bottom-0 left-3 w-3 h-3 bg-black transform rotate-45 translate-y-1.5 shadow-sm"></div>
                    </motion.div>
                 </h2>
                 <p className="mt-6 text-gray-500 max-w-xl mx-auto text-lg font-medium">
                    Curious about what we've accomplished? Let our track record speak for itself.
                 </p>
            </motion.div>

            {/* Cards Grid - Increased Height and Gap */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                
                {/* Card 1: 95+ Brands Served - Vertical Design */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-[48px] p-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col h-[800px] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] transition-all duration-500 group"
                >
                    {/* Inner Image Container with Deep Depth & Zoom Effect */}
                    <div className="flex-1 bg-gradient-to-b from-[#F7F8FA] to-[#EFEFF1] rounded-[40px] mb-8 relative overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.06)] border border-white">
                        {/* Zoomable Content Wrapper */}
                        <div className="w-full h-full relative transition-transform duration-700 ease-out group-hover:scale-[1.03] flex flex-col items-center pt-16 pb-10 px-4">
                            
                            {/* Headline inside graphic */}
                            <div className="text-center mb-10 relative z-10">
                                <h4 className="text-2xl font-bold text-gray-900 leading-tight drop-shadow-sm">
                                    Turn your <span className="inline-flex items-center justify-center bg-blue-100 text-blue-600 rounded-md px-2 py-0.5 mx-1 align-middle shadow-sm"><Users size={18} fill="currentColor" /></span> Shoppers<br/>into Subscribers
                                </h4>
                                <div className="mt-4 inline-block bg-[#1a1a1a] text-white text-[11px] font-bold px-4 py-1.5 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.2)] transform transition-transform group-hover:scale-105 border border-gray-700">
                                    Join My Brand ✔
                                </div>
                            </div>

                            {/* Diagram - Elongated Vertically */}
                            <div className="relative w-full max-w-[260px] flex-1 flex flex-col items-center py-4">
                                {/* Top: Avatars */}
                                <div className="flex gap-6 relative z-10 mb-6">
                                    {[1, 2, 3].map((i) => (
                                        <motion.div 
                                            key={i}
                                            animate={{ y: [0, -8, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                                            className="w-14 h-14 rounded-full bg-white shadow-[0_8px_16px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center justify-center"
                                        >
                                            <div className="w-8 h-8 bg-gray-200 rounded-full shadow-inner"></div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Connecting Lines Animation - Vertical */}
                                <div className="flex-1 w-full flex items-center justify-center relative my-4">
                                    <svg className="w-full h-full absolute inset-0" style={{ overflow: 'visible' }}>
                                        {/* Vertical dashed lines connecting avatars to center */}
                                        <path d="M65 0 C 65 50, 130 50, 130 80" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                                        <path d="M130 0 V 80" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                                        <path d="M195 0 C 195 50, 130 50, 130 80" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                                        
                                        {/* Main Vertical Flow Line */}
                                        <line x1="130" y1="80" x2="130" y2="100%" stroke="#3B82F6" strokeWidth="2.5" className="drop-shadow-sm" />
                                        
                                        {/* Animated Dot traveling down */}
                                        <motion.circle cx="130" cy="80" r="5" fill="#3B82F6" 
                                            animate={{ cy: ["80", "100%"], opacity: [1, 0] }}
                                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                            className="drop-shadow-md"
                                        />
                                    </svg>
                                </div>

                                {/* Bottom: Result Box */}
                                <motion.div 
                                    className="relative z-10 bg-white border border-blue-50 shadow-[0_20px_50px_-10px_rgba(59,130,246,0.3)] rounded-2xl p-6 flex flex-col items-center w-40 group-hover:shadow-[0_30px_60px_-10px_rgba(59,130,246,0.4)] transition-all duration-300 mt-6"
                                >
                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white mb-3 shadow-[0_8px_16px_rgba(59,130,246,0.4)]">
                                        <Zap size={28} fill="white" className="drop-shadow-sm" />
                                    </div>
                                    <div className="text-[11px] text-gray-400 font-medium tracking-wide">Subscription</div>
                                    <div className="text-base font-bold text-gray-900 mt-0.5">Powerhouse</div>
                                </motion.div>
                            </div>
                            
                            {/* Bottom CTA imitation */}
                            <div className="mt-auto bg-white/70 backdrop-blur-md border border-white/80 px-8 py-3.5 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-xs text-gray-500 font-semibold tracking-wide">
                                Transform Your eCom Store
                            </div>
                        </div>
                    </div>
                    <div className="px-6 pb-6">
                        <h3 className="text-2xl font-bold text-gray-900">95+ Brands Served</h3>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed font-medium">
                            Helping businesses across various industries achieve their goals.
                        </p>
                    </div>
                </motion.div>

                {/* Card 2: 8 Years of Experience - Vertical Spacing */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-[48px] p-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col h-[800px] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] transition-all duration-500 group"
                >
                    {/* Inner Zoom Container */}
                    <div className="flex-1 bg-gradient-to-b from-[#F9FAFB] via-white to-[#F3F4F6] rounded-[40px] mb-8 relative overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.06)] border border-white">
                        
                        {/* Scalable Content Wrapper */}
                        <div className="w-full h-full relative transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                            
                            {/* Large "8" Background - Taller and Centered */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-100 mix-blend-multiply pb-12">
                                <svg viewBox="0 0 200 300" className="w-full h-full p-6 drop-shadow-[0_35px_60px_rgba(0,0,0,0.08)]">
                                    <defs>
                                        <linearGradient id="clayGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#E5E7EB" />
                                            <stop offset="100%" stopColor="#D1D5DB" />
                                        </linearGradient>
                                    </defs>
                                    <text 
                                        x="50%" 
                                        y="50%" 
                                        dominantBaseline="middle" 
                                        textAnchor="middle" 
                                        fontSize="280" 
                                        fontWeight="900" 
                                        fill="url(#clayGradient)"
                                        className="font-display tracking-tighter"
                                        style={{ fontFamily: 'Inter, sans-serif' }}
                                    >
                                        8
                                    </text>
                                </svg>
                            </div>

                            {/* Floating Pills - Spread Vertically */}
                            <div className="w-full h-full relative">
                                {[
                                    { text: "Web Designs", top: "10%", right: "12%" },
                                    { text: "Landing pages", top: "8%", left: "12%" },
                                    { text: "Logos", top: "25%", left: "6%" },
                                    { text: "Mobile Apps", top: "32%", right: "5%" },
                                    { text: "Webflow Development", top: "50%", right: "8%" },
                                    { text: "Creative Strategy", bottom: "20%", right: "10%" },
                                    { text: "Pitch Decks", bottom: "16%", left: "12%" },
                                    { text: "Branding", bottom: "35%", left: "6%" },
                                ].map((pill, i) => (
                                    <motion.div
                                        key={pill.text}
                                        animate={{ y: [0, -12, 0] }}
                                        transition={{ duration: 4 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
                                        className="absolute bg-white px-5 py-2.5 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.08)] border border-gray-100 text-[12px] font-bold text-gray-700 z-10 whitespace-nowrap cursor-default group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] group-hover:border-gray-200/80 transition-all duration-500 hover:scale-105"
                                        style={{ top: pill.top, left: pill.left, right: pill.right, bottom: pill.bottom }}
                                    >
                                        {pill.text}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </div>
                    <div className="px-6 pb-6">
                        <h3 className="text-2xl font-bold text-gray-900">8 Years of Experience</h3>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed font-medium">
                            Bringing seasoned expertise to every project with proven results.
                        </p>
                    </div>
                </motion.div>

                {/* Card 3: Savings - Bigger Graph */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[48px] p-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col h-[800px] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] transition-all duration-500 group"
                >
                    {/* Inner Zoom Container */}
                    <div className="flex-1 bg-gradient-to-b from-gray-50 via-green-50/20 to-green-100/30 rounded-[40px] mb-8 relative overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.06)] border border-white">
                        
                        {/* Scalable Content Wrapper */}
                        <div className="w-full h-full relative flex flex-col justify-end transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                            
                            {/* Headline INSIDE Graphic Area */}
                            <div className="absolute top-14 left-8 z-10">
                                <h3 className="font-display text-6xl text-black tracking-tighter drop-shadow-sm">Savings</h3>
                            </div>

                            {/* Dashed Line */}
                            <div className="absolute top-[35%] left-0 right-0 border-t-2 border-dashed border-green-300/50 w-full z-0 drop-shadow-sm"></div>

                            {/* Graph Area - Taller */}
                            <div className="w-full h-[65%] relative -mb-1 -mx-1">
                                <svg className="w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="greenArea" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.6" />
                                            <stop offset="100%" stopColor="#4ade80" stopOpacity="0.05" />
                                        </linearGradient>
                                        <filter id="dropshadow" height="130%">
                                            <feGaussianBlur in="SourceAlpha" stdDeviation="3"/> 
                                            <feOffset dx="2" dy="2" result="offsetblur"/> 
                                            <feComponentTransfer>
                                                <feFuncA type="linear" slope="0.3"/>
                                            </feComponentTransfer>
                                            <feMerge> 
                                                <feMergeNode/> 
                                                <feMergeNode in="SourceGraphic"/> 
                                            </feMerge>
                                        </filter>
                                    </defs>
                                    <motion.path 
                                        d="M0 200 L0 150 Q60 110 90 140 T180 70 T260 40 L300 10 V200 Z"
                                        fill="url(#greenArea)"
                                        initial={{ opacity: 0, pathLength: 0 }}
                                        whileInView={{ opacity: 1, pathLength: 1 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                    />
                                    <motion.path 
                                        d="M0 150 Q60 110 90 140 T180 70 T260 40 L300 10"
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="5"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="drop-shadow-lg"
                                        filter="url(#dropshadow)"
                                    />
                                    {/* Interactive Dot on Hover */}
                                    <circle cx="260" cy="40" r="10" fill="white" stroke="#22c55e" strokeWidth="5" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 shadow-[0_0_20px_rgba(34,197,94,0.6)]" />
                                </svg>
                            </div>
                        </div>

                    </div>
                    <div className="px-6 pb-6">
                        <h3 className="text-2xl font-bold text-gray-900">
                            <span className="text-green-600">$100,000+</span> Saved for Brands
                        </h3>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed font-medium">
                            so they can reinvest where it matters the most.
                        </p>
                    </div>
                </motion.div>

            </div>
        </div>
    </section>
  );
};

export default Achievements;
