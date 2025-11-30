
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Box, Music, Layers, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: "lumina",
    title: "Lumina",
    category: "3D Design",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "sonic",
    title: "Sonic",
    category: "Music Production",
    icon: Music,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "letship",
    title: "Letship",
    category: "Logistics",
    icon: Box,
    image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "muse",
    title: "Muse",
    category: "Photography",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200",
  }
];

const WorkShowcase: React.FC = () => {
  return (
    <section className="w-full relative z-10 pb-32">
        <div className="max-w-7xl mx-auto px-6">
            
            {/* Header */}
            <div className="text-center mb-16">
                <p className="text-gray-500 text-sm md:text-base font-medium mb-3 tracking-wide uppercase">Deep dives into our craft</p>
                <h2 className="font-display text-5xl md:text-6xl text-black tracking-tight drop-shadow-sm">
                    Design Analysis
                </h2>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <motion.div 
                        key={project.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="w-full h-[600px] md:h-[700px] rounded-[48px] overflow-hidden relative group cursor-pointer shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12)] border border-gray-100 bg-gray-100 hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.2)] transition-all duration-500"
                    >
                        {/* Static Inner Shadow */}
                        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.2)] z-20 pointer-events-none rounded-[48px]"></div>
                        
                        {/* Background Image */}
                        <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        />

                        {/* Hover Overlay - Floating Pill */}
                        <div className="absolute bottom-8 left-8 right-8 z-30 flex items-center justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                            
                            {/* View Project Button Pill (Right) */}
                            <Link to={`/analysis/${project.id}`}>
                                <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-[0_10px_25px_rgba(0,0,0,0.25)] hover:bg-gray-50">
                                    View Analysis <ArrowUpRight size={18} strokeWidth={2.5} />
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default WorkShowcase;
