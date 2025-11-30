
import React from 'react';
import { Clock, MessageSquareText, Sprout } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <div className="w-full border-t border-dashed border-gray-300 bg-[#F8F9FA] relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dashed divide-gray-300">
          
          {/* Feature 1 */}
          <div className="py-8 px-4 flex items-center justify-center gap-4 group cursor-default">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-800 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100 group-hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:-translate-y-1">
               <Clock size={24} strokeWidth={1.5} />
            </div>
            <span className="font-semibold text-gray-900 text-sm md:text-base drop-shadow-sm">48 Hours Delivery</span>
          </div>

          {/* Feature 2 */}
          <div className="py-8 px-4 flex items-center justify-center gap-4 group cursor-default">
             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-800 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100 group-hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:-translate-y-1">
               <MessageSquareText size={24} strokeWidth={1.5} />
            </div>
            <span className="font-semibold text-gray-900 text-sm md:text-base drop-shadow-sm">Access to Private Design Portal</span>
          </div>

          {/* Feature 3 */}
          <div className="py-8 px-4 flex items-center justify-center gap-4 group cursor-default">
             <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-800 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100 group-hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:-translate-y-1">
                <Sprout size={24} strokeWidth={1.5} />
            </div>
            <span className="font-semibold text-gray-900 text-sm md:text-base drop-shadow-sm">Unlimited Design Requests</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Features;
