
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';

// Define the tips for each section
const SECTION_TIPS = {
    hero: [
        { text: "Pixel Perfect Design", color: "#EC4899" }, // Pink
        { text: "High Conversion", color: "#3B82F6" },    // Blue
        { text: "Check Pricing", color: "#F59E0B" }       // Amber
    ],
    features: [
        { text: "48h Turnaround", color: "#EC4899" },
        { text: "Private Portal", color: "#3B82F6" },
        { text: "Unlimited Requests", color: "#F59E0B" }
    ],
    testimonials: [
        { text: "Real Client Love", color: "#EC4899" },
        { text: "Verified Reviews", color: "#3B82F6" },
        { text: "Trust Signals", color: "#F59E0B" }
    ],
    achievements: [
        { text: "Smooth Animations", color: "#EC4899" },
        { text: "Data Visualization", color: "#3B82F6" },
        { text: "Proven Results", color: "#F59E0B" }
    ],
    work: [
        { text: "Deep Dive Analysis", color: "#EC4899" },
        { text: "3D & Interactions", color: "#3B82F6" },
        { text: "Click to Explore", color: "#F59E0B" }
    ],
    footer: [
        { text: "Ready to Scale?", color: "#EC4899" },
        { text: "Book a Call", color: "#3B82F6" },
        { text: "Stay Updated", color: "#F59E0B" }
    ]
};

const Cursor = ({ color, text, x, y, delay }: { color: string, text: string, x: any, y: any, delay: number }) => {
  return (
    <motion.div
      style={{ x, y }}
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex flex-col items-start"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cursor SVG with Drop Shadow */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 -ml-1 -mt-1 drop-shadow-xl transform -rotate-12"
        style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }}
      >
        <path
          d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19138L11.7841 12.3673H5.65376Z"
          fill={color}
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
      
      {/* Tooltip Pill with Shadow */}
      <motion.div
        className="px-4 py-2 rounded-full text-[12px] font-bold text-white whitespace-nowrap ml-5 -mt-2 border-[1.5px] border-white/20 backdrop-blur-md flex items-center gap-2"
        style={{ 
            backgroundColor: color,
            boxShadow: '0 8px 20px -4px rgba(0,0,0,0.4), 0 4px 8px -2px rgba(0,0,0,0.2)' 
        }}
        layout
      >
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"/>
        <AnimatePresence mode="wait">
            <motion.span
                key={text}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
            >
                {text}
            </motion.span>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

const CollaborativeCursors = () => {
    const [currentSection, setCurrentSection] = useState<keyof typeof SECTION_TIPS>('hero');
    
    // Start off-screen
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Physics configs for organic "swarm" feel
    const spring1 = { damping: 30, stiffness: 200, mass: 0.8 }; 
    const spring2 = { damping: 40, stiffness: 150, mass: 1.2 }; 
    const spring3 = { damping: 50, stiffness: 100, mass: 1.5 }; 

    // Motion values
    const x1 = useSpring(mouseX, spring1);
    const y1 = useSpring(mouseY, spring1);

    const x2 = useSpring(mouseX, spring2);
    const y2 = useSpring(mouseY, spring2);

    const x3 = useSpring(mouseX, spring3);
    const y3 = useSpring(mouseY, spring3);
    
    // Offsets to prevent stacking
    const x1Offset = useTransform(x1, val => val + 20);
    const y1Offset = useTransform(y1, val => val + 10);

    const x2Offset = useTransform(x2, val => val + 60);
    const y2Offset = useTransform(y2, val => val + 40);

    const x3Offset = useTransform(x3, val => val - 40);
    const y3Offset = useTransform(y3, val => val + 70);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            const h = window.innerHeight;
            
            // Basic section detection based on scroll position approximation
            // Ideally this would use IntersectionObserver on sections, but scrollY is robust enough for this demo
            if (y < 700) setCurrentSection('hero');
            else if (y < 1300) setCurrentSection('features');
            else if (y < 2400) setCurrentSection('testimonials');
            else if (y < 3400) setCurrentSection('achievements');
            else if (y < 4200) setCurrentSection('work');
            else setCurrentSection('footer');
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [mouseX, mouseY]);

    const tips = SECTION_TIPS[currentSection];

    return (
        <>
            <Cursor color={tips[0].color} text={tips[0].text} x={x1Offset} y={y1Offset} delay={0} />
            <Cursor color={tips[1].color} text={tips[1].text} x={x2Offset} y={y2Offset} delay={0.1} />
            <Cursor color={tips[2].color} text={tips[2].text} x={x3Offset} y={y3Offset} delay={0.2} />
        </>
    );
};

export default CollaborativeCursors;
