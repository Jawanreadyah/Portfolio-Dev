
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type SVGProps,
} from "react"
import { Heart, Box, Zap, Layers, Triangle, Circle, Hexagon, Command } from 'lucide-react';
import { motion, Variants, AnimatePresence } from 'framer-motion';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 20
    }
  }
};

// --- Logo Carousel Logic ---

interface Logo {
  name: string
  id: number
  img: React.ComponentType<React.SVGProps<SVGSVGElement>>
}

interface LogoColumnProps {
  logos: Logo[]
  index: number
  currentTime: number
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const distributeLogos = (allLogos: Logo[], columnCount: number): Logo[][] => {
  const shuffled = shuffleArray(allLogos)
  const columns: Logo[][] = Array.from({ length: columnCount }, () => [])

  shuffled.forEach((logo, index) => {
    columns[index % columnCount].push(logo)
  })

  const maxLength = Math.max(...columns.map((col) => col.length))
  columns.forEach((col) => {
    while (col.length < maxLength) {
      col.push(shuffled[Math.floor(Math.random() * shuffled.length)])
    }
  })

  return columns
}

const LogoColumn: React.FC<LogoColumnProps> = React.memo(
  ({ logos, index, currentTime }) => {
    const cycleInterval = 2000
    const columnDelay = index * 200
    const adjustedTime = (currentTime + columnDelay) % (cycleInterval * logos.length)
    const currentIndex = Math.floor(adjustedTime / cycleInterval)
    const CurrentLogo = useMemo(() => logos[currentIndex].img, [logos, currentIndex])

    return (
      <motion.div
        className="relative h-16 w-24 md:h-24 md:w-48 overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: index * 0.1,
          duration: 0.5,
          ease: "easeOut",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${logos[currentIndex].id}-${currentIndex}`}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ y: "20%", opacity: 0, filter: "blur(4px)" }}
            animate={{
              y: "0%",
              opacity: 1,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 20,
                mass: 1,
                bounce: 0.2,
                duration: 0.5,
              },
            }}
            exit={{
              y: "-20%",
              opacity: 0,
              filter: "blur(4px)",
              transition: {
                type: "tween",
                ease: "easeIn",
                duration: 0.3,
              },
            }}
          >
            <CurrentLogo className="h-full w-full max-h-[60%] max-w-[80%] object-contain opacity-50 hover:opacity-100 transition-opacity duration-300 text-gray-800" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    )
  }
)

interface LogoCarouselProps {
  columnCount?: number
  logos: Logo[]
}

function LogoCarousel({ columnCount = 2, logos }: LogoCarouselProps) {
  const [logoSets, setLogoSets] = useState<Logo[][]>([])
  const [currentTime, setCurrentTime] = useState(0)

  const updateTime = useCallback(() => {
    setCurrentTime((prevTime) => prevTime + 100)
  }, [])

  useEffect(() => {
    const intervalId = setInterval(updateTime, 100)
    return () => clearInterval(intervalId)
  }, [updateTime])

  useEffect(() => {
    const distributedLogos = distributeLogos(logos, columnCount)
    setLogoSets(distributedLogos)
  }, [logos, columnCount])

  return (
    <div className="flex space-x-4 md:space-x-8 justify-center items-center w-full max-w-7xl mx-auto px-6">
      {logoSets.map((logos, index) => (
        <LogoColumn
          key={index}
          logos={logos}
          index={index}
          currentTime={currentTime}
        />
      ))}
    </div>
  )
}

// --- Logo Components ---

const BareenLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 40" fill="currentColor" {...props}>
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="serif" fontWeight="bold" fontSize="28">BAREEN</text>
  </svg>
)

const SprintLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 40" fill="currentColor" {...props}>
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontStyle="italic" fontWeight="900" fontSize="28">sprint</text>
  </svg>
)

const SkybagsLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 40" fill="currentColor" {...props}>
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontWeight="300" fontSize="26" letterSpacing="2">Skybags</text>
  </svg>
)

const DharaShethLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 140 40" fill="currentColor" {...props}>
    <rect x="5" y="5" width="130" height="30" stroke="currentColor" strokeWidth="2" fill="none" />
    <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="16">DHARA SHETH</text>
  </svg>
)

const MidisicLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 40" fill="currentColor" {...props}>
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" fontSize="24">midisic</text>
  </svg>
)

const FadLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 60 60" fill="currentColor" {...props}>
    <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="2" fill="none"/>
    <text x="30" y="25" textAnchor="middle" fontSize="12" fontWeight="bold">FAD</text>
    <text x="30" y="40" textAnchor="middle" fontSize="8">INSTITUTE</text>
  </svg>
)

const TldvLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 40" fill="currentColor" {...props}>
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontWeight="800" fontSize="32" letterSpacing="-2">tl;dv</text>
  </svg>
)

const LetshipLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 40" fill="currentColor" {...props}>
    <rect x="10" y="10" width="20" height="20" rx="4" fill="currentColor" opacity="0.3"/>
    <text x="70" y="50%" dominantBaseline="middle" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold" fontSize="22">Letship</text>
  </svg>
)

// Additional Dummy Logos to fill carousel
const Logo9 = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 40" fill="currentColor" {...props}>
        <path d="M20 20 L30 10 L40 20 L30 30 Z" fill="currentColor" />
        <text x="60" y="25" fontWeight="bold" fontSize="18">Prisma</text>
    </svg>
)
const Logo10 = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 40" fill="currentColor" {...props}>
        <circle cx="25" cy="20" r="10" fill="currentColor" opacity="0.5" />
        <text x="60" y="25" fontWeight="bold" fontSize="18">Circle</text>
    </svg>
)
const Logo11 = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 40" fill="currentColor" {...props}>
        <rect x="15" y="10" width="20" height="20" fill="currentColor" opacity="0.5" />
        <text x="60" y="25" fontWeight="bold" fontSize="18">Box</text>
    </svg>
)
const Logo12 = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 40" fill="currentColor" {...props}>
         <path d="M25 5 L35 35 L15 35 Z" fill="currentColor" opacity="0.5"/>
        <text x="60" y="25" fontWeight="bold" fontSize="18">Delta</text>
    </svg>
)

const allLogos: Logo[] = [
  { name: "Bareen", id: 1, img: BareenLogo },
  { name: "Sprint", id: 2, img: SprintLogo },
  { name: "Skybags", id: 3, img: SkybagsLogo },
  { name: "Dhara", id: 4, img: DharaShethLogo },
  { name: "Midisic", id: 5, img: MidisicLogo },
  { name: "FAD", id: 6, img: FadLogo },
  { name: "tldv", id: 7, img: TldvLogo },
  { name: "Letship", id: 8, img: LetshipLogo },
  { name: "Prisma", id: 9, img: Logo9 },
  { name: "Circle", id: 10, img: Logo10 },
  { name: "Box", id: 11, img: Logo11 },
  { name: "Delta", id: 12, img: Logo12 },
]


const Testimonials: React.FC = () => {
  return (
    <div className="w-full py-20 relative z-10 overflow-hidden bg-transparent">
      
      {/* Centered Cards Container */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-wrap justify-center gap-8 px-6 max-w-[1440px] mx-auto mb-20"
      >
        {/* Card 1: 505 Coffee */}
        <motion.div variants={item} className="flex-1 min-w-[340px] max-w-[420px] bg-white rounded-[32px] p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] transition-shadow duration-500">
          {/* Image Area */}
          <div className="h-80 rounded-[24px] overflow-hidden relative mb-4 group cursor-pointer shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] bg-gray-100 border border-black/5">
             {/* Inner Shadow Overlay */}
             <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.15)] rounded-[24px]"></div>
             
             {/* Actual Image - No overlays */}
             <img 
                src="https://i.imghippo.com/files/LtL2136xJc.png" 
                alt="Coffee Brand" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
             />
          </div>

          {/* Text Content */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-4 relative flex-1 border border-gray-100/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.01)]">
             <p className="text-lg text-gray-800 leading-relaxed font-medium">
               Dev's  design quality is unmatched. Whether it's branding or marketing materials, their service keeps everything seamless.
             </p>
          </div>

          {/* Reply */}
          <div className="flex justify-end mb-6 px-2">
             <div className="bg-white rounded-2xl py-2.5 px-5 text-xs font-semibold text-gray-700 flex items-center gap-1.5 transform hover:scale-105 transition-transform border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                We'll love to work with you <Heart size={12} className="text-emerald-500 fill-emerald-500 drop-shadow-sm" />
                <span className="text-[10px] text-gray-400 font-normal ml-1">Devprod.</span>
             </div>
          </div>

          {/* Author */}
          <div className="mt-auto flex items-center gap-3 px-3 pb-2">
             <img src="https://sdmntprwestus2.oaiusercontent.com/files/00000000-5af0-61f8-ae01-92385a0ef99e/raw?se=2025-11-29T22%3A12%3A43Z&sp=r&sv=2024-08-04&sr=b&scid=eed04e40-daf7-49ee-851a-3896e41b3f62&skoid=4a431cd2-eafd-49c7-90be-bbb4d45e696d&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-11-29T20%3A41%3A30Z&ske=2025-11-30T20%3A41%3A30Z&sks=b&skv=2024-08-04&sig=39fDbknk7YoGB2f/ki4GzUj6UrXaLrY/usZcCQwweyM%3D" alt="Rohan" className="w-12 h-12 rounded-full object-cover  border border-gray-200 shadow-md" />
             <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 drop-shadow-sm">Zeal it events</span>
                <span className="text-xs text-gray-500">Event Management Company</span>
             </div>
          </div>
        </motion.div>

        {/* Card 2: Sound Station */}
        <motion.div variants={item} className="flex-1 min-w-[340px] max-w-[420px] bg-white rounded-[32px] p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] transition-shadow duration-500">
          {/* Image Area */}
          <div className="h-80 rounded-[24px] overflow-hidden relative mb-4 group cursor-pointer shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] bg-black border border-black/5">
             {/* Inner Shadow Overlay */}
             <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] rounded-[24px]"></div>

             <img 
                src="https://i.imghippo.com/files/taz6926LQA.png" 
                alt="Music Dashboard" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
             />
          </div>

          {/* Text Content */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-4 flex-1 border border-gray-100/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.01)]">
             <p className="text-lg text-gray-800 leading-relaxed font-medium">
               We've been using  DevProd. for months, and their designs always exceed expectations. Reliable, fast, and creative!
             </p>
          </div>

          {/* Reply */}
          <div className="flex justify-end mb-6 px-2">
             <div className="bg-white rounded-2xl py-2.5 px-5 text-xs font-semibold text-gray-700 flex items-center gap-1.5 transform hover:scale-105 transition-transform border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                Thank you for the feedback
                <span className="text-[10px] text-gray-400 font-normal ml-1">Devprod.</span>
             </div>
          </div>

           {/* Author */}
           <div className="mt-auto flex items-center gap-3 px-3 pb-2">
             <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces" alt="Khushi" className="w-12 h-12 rounded-full object-cover grayscale border border-gray-200 shadow-md" />
             <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 drop-shadow-sm">Marza Hypermarket</span>
                <span className="text-xs text-gray-500">Hypermarket based in qatar</span>
             </div>
          </div>
        </motion.div>

        {/* Card 3: AI Meeting */}
        <motion.div variants={item} className="flex-1 min-w-[340px] max-w-[420px] bg-white rounded-[32px] p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] transition-shadow duration-500">
          {/* Image Area */}
          <div className="h-80 rounded-[24px] overflow-hidden relative mb-4 group cursor-pointer shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] bg-blue-50 border border-black/5">
              {/* Inner Shadow Overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] rounded-[24px]"></div>

              <img 
                src="https://i.imghippo.com/files/rCx3337Cnk.png" 
                alt="Dashboard" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
             />
          </div>

          {/* Text Content */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-4 flex-1 border border-gray-100/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.01)]">
             <p className="text-lg text-gray-800 leading-relaxed font-medium">
               Functional design meets beauty. Work with Dev if you can. His designs are always creative and aligned with our brand.
             </p>
          </div>

          {/* Reply */}
          <div className="flex justify-end mb-6 px-2">
             <div className="bg-white rounded-2xl py-2.5 px-5 text-xs font-semibold text-gray-700 flex items-center gap-1.5 transform hover:scale-105 transition-transform border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                Thank you tl;dv
                <span className="text-[10px] text-gray-400 font-normal ml-1">DevProd.</span>
             </div>
          </div>

           {/* Author */}
           <div className="mt-auto flex items-center gap-3 px-3 pb-2">
             <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                 tl;dv
             </div>
             <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 drop-shadow-sm">aspire market</span>
                <span className="text-xs text-gray-500">Landing Page Desgin</span>
             </div>
          </div>
        </motion.div>

      </motion.div>

      {/* New Logo Carousel Implementation */}
      <div className="w-full border-t border-dashed border-gray-200 bg-white/50 backdrop-blur-sm py-16 shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.05)]">
         <LogoCarousel columnCount={3} logos={allLogos} />
      </div>
    </div>
  );
};

export default Testimonials;
