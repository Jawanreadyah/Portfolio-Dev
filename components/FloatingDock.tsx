
import React from 'react';
import { Home, Trophy, PenTool, Library, CircleHelp } from 'lucide-react';

const DockItem = ({ icon: Icon }: { icon: any }) => (
    <button className="group relative p-2.5 rounded-full hover:bg-gray-50 text-gray-400 hover:text-black transition-all duration-300 hover:scale-110">
        <Icon size={20} strokeWidth={2} className="transition-transform duration-300 group-hover:-translate-y-0.5 drop-shadow-sm" />
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg">
            Label
        </span>
    </button>
);

const FloatingDock: React.FC = () => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 p-2 bg-white rounded-full shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] border border-gray-100 transition-all hover:shadow-[0_20px_50px_-5px_rgba(0,0,0,0.2)]">
      
      {/* Navigation Icons */}
      <div className="flex items-center gap-1 px-1">
        <DockItem icon={Home} />
        <DockItem icon={Trophy} />
        <DockItem icon={PenTool} />
        <DockItem icon={Library} />
        <DockItem icon={CircleHelp} />
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-gray-200 mx-1"></div>

      {/* CTA Button */}
      <button className="bg-[#1a1a1a] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-black transition-all hover:scale-105 active:scale-95 duration-300 whitespace-nowrap shadow-[0_8px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_25px_rgba(0,0,0,0.35)]">
        View Plans and Pricing
      </button>
    </div>
  );
};

export default FloatingDock;
