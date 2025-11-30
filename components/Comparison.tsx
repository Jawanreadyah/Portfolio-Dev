
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, User } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section className="w-full py-32 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col gap-6">
            
            {/* Top Row: 3 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Card 1: 100% Customizable */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#0A0A0A] rounded-[32px] p-8 flex flex-col items-center text-center relative overflow-hidden h-[420px] border border-white/5 shadow-2xl group"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,255,255,0.05)] rounded-[32px] pointer-events-none z-20 transition-all duration-500 group-hover:shadow-[inset_0_0_80px_rgba(255,255,255,0.1)]"></div>
                    
                    <div className="flex-1 w-full flex items-center justify-center p-4">
                        <img 
                            src="https://i.imghippo.com/files/ejkk5813Zw.png" 
                            alt="100% Customizable" 
                            className="w-full h-full object-contain scale-110 opacity-90 group-hover:scale-115 group-hover:opacity-100 transition-all duration-500"
                        />
                    </div>
                    
                    <div className="relative z-10 mt-auto">
                         <h3 className="text-white text-2xl font-bold mb-1">Customizable</h3>
                    </div>
                </motion.div>

                {/* Card 2: Secure by default */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-[#0A0A0A] rounded-[32px] p-8 flex flex-col items-center text-center relative overflow-hidden h-[420px] border border-white/5 shadow-2xl group"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,255,255,0.05)] rounded-[32px] pointer-events-none z-20 transition-all duration-500 group-hover:shadow-[inset_0_0_80px_rgba(255,255,255,0.1)]"></div>
                    
                    <div className="flex-1 w-full flex items-center justify-center p-8">
                         <img 
                            src="https://sdmntpritalynorth.oaiusercontent.com/files/00000000-e9a8-6246-8923-093f0661d874/raw?se=2025-11-29T21%3A58%3A50Z&sp=r&sv=2024-08-04&sr=b&scid=1ccb828d-4e73-42ea-bc15-9f867f2dc6ab&skoid=71e8fa5c-90a9-4c17-827b-14c3005164d6&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-11-28T23%3A06%3A51Z&ske=2025-11-29T23%3A06%3A51Z&sks=b&skv=2024-08-04&sig=G46apXx99jwkUWZhh0hYCbIqMredvgFKwDralUIpbZU%3D"
                            alt="Fingerprint"
                            className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        />
                    </div>

                    <div className="relative z-10 mt-auto">
                         <h3 className="text-white text-xl font-bold mb-3">Secure by default</h3>
                         <p className="text-gray-400 text-sm leading-relaxed max-w-[200px] mx-auto">
                             Provident fugit and vero voluptate. magnam magni doloribus dolores voluptates a sapiente nisi.
                         </p>
                    </div>
                </motion.div>

                {/* Card 3: Faster than light */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="bg-[#0A0A0A] rounded-[32px] p-8 flex flex-col items-center text-center relative overflow-hidden h-[420px] border border-white/5 shadow-2xl group"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,255,255,0.05)] rounded-[32px] pointer-events-none z-20 transition-all duration-500 group-hover:shadow-[inset_0_0_80px_rgba(255,255,255,0.1)]"></div>

                    <div className="flex-1 w-full flex items-center justify-center p-2">
                        <img 
                            src="https://sdmntpritalynorth.oaiusercontent.com/files/00000000-3e48-6246-86f1-3d6b7638e58f/raw?se=2025-11-29T21%3A58%3A50Z&sp=r&sv=2024-08-04&sr=b&scid=1ccb828d-4e73-42ea-bc15-9f867f2dc6ab&skoid=71e8fa5c-90a9-4c17-827b-14c3005164d6&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-11-28T23%3A36%3A48Z&ske=2025-11-29T23%3A36%3A48Z&sks=b&skv=2024-08-04&sig=EBdRjXNmAG3wVQnsVj4tPBDgrH%2BRmC7ZIj/217dpqpI%3D"
                            alt="Graph"
                            className="w-full h-full object-contain scale-110 group-hover:scale-125 transition-transform duration-700"
                        />
                    </div>

                    <div className="relative z-10 mt-auto">
                         <h3 className="text-white text-xl font-bold mb-3">Faster than light</h3>
                         <p className="text-gray-400 text-sm leading-relaxed max-w-[200px] mx-auto">
                             Provident fugit vero voluptate. magnam magni doloribus dolores voluptates inventore nisi.
                         </p>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Row: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Card 4: Detailed Graph */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="bg-[#0A0A0A] rounded-[32px] p-10 flex flex-row items-center relative overflow-hidden h-[360px] border border-white/5 shadow-2xl group"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,255,255,0.05)] rounded-[32px] pointer-events-none z-20 transition-all duration-500 group-hover:shadow-[inset_0_0_80px_rgba(255,255,255,0.1)]"></div>
                    
                    <div className="w-1/2 flex flex-col justify-center relative z-10">
                        <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                            <ShieldCheck size={20} className="text-gray-400" />
                        </div>
                        <h3 className="text-white text-2xl font-bold mb-4">Faster than light</h3>
                         <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
                             Provident fugit vero voluptate. Voluptates a sapiente inventore nisi.
                         </p>
                    </div>

                    <div className="absolute right-0 top-10 bottom-10 w-1/2">
                        {/* Simulating the graph from image 3, reusing it but cropping/styling differently */}
                         <img 
                            src="https://sdmntpritalynorth.oaiusercontent.com/files/00000000-3e48-6246-86f1-3d6b7638e58f/raw?se=2025-11-29T21%3A58%3A50Z&sp=r&sv=2024-08-04&sr=b&scid=1ccb828d-4e73-42ea-bc15-9f867f2dc6ab&skoid=71e8fa5c-90a9-4c17-827b-14c3005164d6&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-11-28T23%3A36%3A48Z&ske=2025-11-29T23%3A36%3A48Z&sks=b&skv=2024-08-04&sig=EBdRjXNmAG3wVQnsVj4tPBDgrH%2BRmC7ZIj/217dpqpI%3D"
                            alt="Graph Detail"
                            className="w-full h-full object-cover object-left opacity-60 mix-blend-screen scale-125 translate-x-4"
                        />
                    </div>
                </motion.div>

                {/* Card 5: Keep your loved ones safe */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="bg-[#0A0A0A] rounded-[32px] p-10 flex flex-row items-center relative overflow-hidden h-[360px] border border-white/5 shadow-2xl group"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,255,255,0.05)] rounded-[32px] pointer-events-none z-20 transition-all duration-500 group-hover:shadow-[inset_0_0_80px_rgba(255,255,255,0.1)]"></div>
                    
                    <div className="w-1/2 flex flex-col justify-center relative z-10 pr-4">
                        <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center mb-6">
                            <User size={20} className="text-gray-400" />
                        </div>
                        <h3 className="text-white text-2xl font-bold mb-4">Keep your loved ones safe</h3>
                         <p className="text-gray-400 text-sm leading-relaxed max-w-[240px]">
                             Voluptate. magnam magni doloribus dolores voluptates a sapiente inventore nisi.
                         </p>
                    </div>

                    <div className="absolute right-0 top-0 bottom-0 w-1/2 flex flex-col justify-center gap-4 pr-10">
                        {/* Avatar List Simulation */}
                        <div className="flex items-center gap-3 justify-end transform translate-x-4">
                            <div className="bg-[#1a1a1a] border border-gray-800 rounded-md px-3 py-1 text-white text-xs">Likeur</div>
                            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=faces" className="w-10 h-10 rounded-full border border-gray-700 grayscale" alt="User" />
                        </div>
                        <div className="flex items-center gap-3 justify-end mr-8">
                             <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=faces" className="w-10 h-10 rounded-full border border-gray-700 grayscale" alt="User" />
                             <div className="bg-[#1a1a1a] border border-gray-800 rounded-md px-3 py-1 text-white text-xs">M. Irung</div>
                        </div>
                         <div className="flex items-center gap-3 justify-end transform translate-x-2">
                             <div className="bg-[#1a1a1a] border border-gray-800 rounded-md px-3 py-1 text-white text-xs">B. Ng</div>
                             <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=faces" className="w-10 h-10 rounded-full border border-gray-700 grayscale" alt="User" />
                        </div>
                    </div>
                </motion.div>

            </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;
