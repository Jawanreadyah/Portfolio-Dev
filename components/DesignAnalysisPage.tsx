
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const projectData: Record<string, any> = {
  lumina: {
    title: "Lumina",
    subtitle: "Redefining Light in Digital Spaces",
    client: "Lumina Lighting Co.",
    year: "2024",
    services: ["Branding", "Web Design", "3D Rendering"],
    description: "Lumina explores the intersection of volumetric lighting and minimalist 3D geometry. Our goal was to create a visual language that feels ethereal yet grounded, using ray-tracing techniques to simulate realistic light interactions.",
    challenge: "The primary challenge was to balance high-fidelity 3D rendering with web performance. We needed the visuals to feel immersive without weighing down the browser with heavy assets.",
    solution: "We utilized WebGL optimizations and baked lighting textures to achieve cinema-quality visuals at 60fps. The color palette was restricted to neon greens and cool blues to maintain a futuristic aesthetic.",
    heroImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2400",
    detailImages: [
      "https://images.unsplash.com/photo-1633511090164-b43840ea1607?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1614726365723-49cfae967571?auto=format&fit=crop&q=80&w=1200",
    ]
  },
  sonic: {
    title: "Sonic",
    subtitle: "Visualizing Sound Waves",
    client: "Sonic Audio Labs",
    year: "2023",
    services: ["Product Design", "UI/UX", "Prototyping"],
    description: "Sonic is a conceptual interface for a modern DAW (Digital Audio Workstation). We focused on tactile controls and a dark mode interface that reduces eye strain during long studio sessions.",
    challenge: "Traditional audio software is cluttered and intimidating. Sonic aims to strip away the complexity while retaining professional-grade features.",
    solution: "We implemented a modular layout system where users can snap panels together. The visualizer reacts in real-time to audio input, providing immediate visual feedback.",
    heroImage: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2400",
    detailImages: [
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=1200",
    ]
  },
  letship: {
    title: "Letship",
    subtitle: "Logistics Simplified",
    client: "Letship Global",
    year: "2023",
    services: ["Mobile App", "Branding", "Strategy"],
    description: "Letship streamlines the complex world of global freight. The design language uses bold industrial oranges and strong typography to convey reliability and speed.",
    challenge: "Making tracking numbers and shipping manifests look 'sexy' is hard. We needed to present data in a way that was instantly readable and actionable.",
    solution: "We used large, card-based UI elements and a high-contrast color scheme. Key information like ETA and location is prioritized visually over secondary details.",
    heroImage: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=2400",
    detailImages: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1494412574643-35d3d4018519?auto=format&fit=crop&q=80&w=1200",
    ]
  },
  muse: {
    title: "Muse",
    subtitle: "The Photographer's Portfolio",
    client: "Muse Collective",
    year: "2024",
    services: ["Web Design", "Development", "Art Direction"],
    description: "Muse is a portfolio platform designed to get out of the way. The interface is minimal, allowing the photography to take center stage. Typography is elegant and understated.",
    challenge: "Portfolios often distract from the work. We wanted a navigation system that was intuitive but invisible.",
    solution: "We used a masonry layout that adapts to image aspect ratios automatically. The navigation collapses into a single icon, maximizing screen real estate for the artwork.",
    heroImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=2400",
    detailImages: [
      "https://images.unsplash.com/photo-1554048612-387768052bf7?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200",
    ]
  }
};

const DesignAnalysisPage: React.FC = () => {
  const { id } = useParams();
  const project = id ? projectData[id] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="text-center">
            <h2 className="text-4xl font-display mb-4">Project Not Found</h2>
            <Link to="/" className="text-blue-600 hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-black selection:text-white">
      <div className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white pointer-events-none">
          {/* We reuse the header structure but make it white/minimal for the case study */}
          <div className="w-full max-w-7xl mx-auto px-6 h-[80px] flex items-center justify-between">
             <Link to="/" className="pointer-events-auto flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity">
                <ArrowLeft size={16} /> Kree8
             </Link>
          </div>
      </div>

      <main>
        
        {/* Full Screen Hero */}
        <div className="w-full h-[80vh] relative overflow-hidden">
            <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20">
                <h1 className="font-display text-7xl md:text-9xl text-white uppercase tracking-tighter mb-4 drop-shadow-lg">
                    {project.title}
                </h1>
                <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-light">
                    {project.subtitle}
                </p>
            </div>
        </div>

        {/* Project Meta Data Grid */}
        <div className="border-b border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
                    <div>
                        <span className="block text-gray-400 mb-1 uppercase tracking-wider text-xs font-bold">Client</span>
                        <span className="text-lg font-medium">{project.client}</span>
                    </div>
                    <div>
                        <span className="block text-gray-400 mb-1 uppercase tracking-wider text-xs font-bold">Services</span>
                        <span className="text-lg font-medium">{project.services.join(", ")}</span>
                    </div>
                    <div>
                        <span className="block text-gray-400 mb-1 uppercase tracking-wider text-xs font-bold">Year</span>
                        <span className="text-lg font-medium">{project.year}</span>
                    </div>
                    <div className="flex items-center justify-end">
                        <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors">
                            Live Site <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {/* Editorial Content - The Concept */}
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <div className="flex flex-col md:flex-row gap-16 items-start">
                <div className="md:w-1/3 sticky top-24">
                    <h2 className="font-display text-4xl md:text-5xl uppercase mb-6">The Concept</h2>
                    <div className="h-1 w-20 bg-black mb-6"></div>
                </div>
                <div className="md:w-2/3">
                    <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-800 mb-8">
                        {project.description}
                    </p>
                    <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
                        We started with a simple premise: how do we make the complex feel simple? The answer lay in a rigorous process of subtraction, removing every element that wasn't absolutely essential to the user's goal.
                    </p>
                </div>
            </div>
        </div>

        {/* Large Visual Break */}
        <div className="w-full py-10 bg-gray-50">
             <div className="max-w-[1600px] mx-auto">
                <img src={project.detailImages[0]} alt="Detail View" className="w-full rounded-[32px] shadow-2xl" />
             </div>
        </div>

        {/* Dark Section - Challenge & Solution */}
        <div className="bg-[#0A0A0A] text-white py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                    <div>
                        <span className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-4 block">01. The Challenge</span>
                        <h3 className="font-display text-3xl md:text-4xl mb-6">Breaking through the noise</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            {project.challenge}
                        </p>
                    </div>
                    <div>
                         <span className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-4 block">02. The Solution</span>
                        <h3 className="font-display text-3xl md:text-4xl mb-6">Clarity in design</h3>
                         <p className="text-gray-400 text-lg leading-relaxed">
                            {project.solution}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Second Visual */}
         <div className="w-full h-[80vh] relative">
            <img src={project.detailImages[1]} alt="Detail View 2" className="w-full h-full object-cover" />
         </div>

         {/* Navigation to Next */}
         <div className="py-24 md:py-32 text-center bg-white">
             <p className="text-gray-400 uppercase tracking-widest text-sm font-bold mb-4">Next Project</p>
             <Link to="/" className="font-display text-5xl md:text-7xl uppercase hover:text-blue-600 transition-colors inline-flex items-center gap-4 group">
                 View Portfolio <ArrowUpRight className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" size={60} />
             </Link>
         </div>

      </main>
      
      <Footer />
    </div>
  );
};

export default DesignAnalysisPage;
