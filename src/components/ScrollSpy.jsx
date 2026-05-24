import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

export default function ScrollSpy() {
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredSection, setHoveredSection] = useState(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section is in the middle of the viewport
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed right-4 md:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center select-none">
      {/* 
        Width of 16 (64px) ensures a good interactive zone.
        Height of 360px matches the SVG line dimensions.
      */}
      <div className="relative w-16 h-[360px]">
        {/* SVG Scroll Line - aligned to the right side of our container */}
        <svg 
          width="20" 
          height="360" 
          viewBox="0 0 20 360" 
          className="absolute right-1 top-0 pointer-events-none"
        >
          {/* Background Track Line (More visible light gray/white) */}
          <path
            d="M 10 10 L 10 350"
            stroke="rgba(250, 246, 240, 0.25)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="60 10"
          />
          
          {/* Ambient Glow layer under the active progress line */}
          <motion.path
            d="M 10 10 L 10 350"
            stroke="#FAF6F0"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="60 10"
            opacity="0.4"
            style={{ 
              pathLength: scrollYProgress,
              filter: 'blur(4px)'
            }}
            transition={{ ease: "easeOut" }}
          />

          {/* Active Progress Line */}
          <motion.path
            d="M 10 10 L 10 350"
            stroke="#FAF6F0"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="60 10"
            style={{ pathLength: scrollYProgress }}
            transition={{ ease: "easeOut" }}
          />
        </svg>

        {/* Labels & Click/Hover targets */}
        {SECTIONS.map((section, index) => {
          const isCurrentActive = activeSection === section.id;
          const isCurrentHovered = hoveredSection === section.id;
          const isVisible = isCurrentActive || isCurrentHovered;

          // Vertical center coordinate of this segment
          const yCenter = 10 + index * 70 + 30;

          return (
            <div key={section.id}>
              {/* Animated Text Label (Positioned safely to the left of the dot) */}
              <AnimatePresence>
                {isVisible && (
                  <motion.a
                    href={`#${section.id}`}
                    initial={{ opacity: 0, x: -10, y: '-50%', filter: 'blur(2px)' }}
                    animate={{ opacity: 1, x: 0, y: '-50%', filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -10, y: '-50%', filter: 'blur(2px)' }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute right-12 text-[10px] font-display tracking-[0.12em] uppercase font-bold text-right whitespace-nowrap transition-colors duration-300 ${
                      isCurrentActive 
                        ? 'text-foreground [text-shadow:0_0_8px_rgba(250,246,240,0.4)]' 
                        : 'text-foreground/50 hover:text-foreground/80'
                    }`}
                    style={{ top: `${yCenter}px` }}
                  >
                    {section.label}
                  </motion.a>
                )}
              </AnimatePresence>

              {/* Indicator Dot (Sits between the text label and the scroll line) */}
              <div
                className="absolute right-8 pointer-events-none transition-all duration-300"
                style={{
                  top: `${yCenter}px`,
                  transform: 'translate(50%, -50%)',
                }}
              >
                <div 
                  className={`rounded-full transition-all duration-300 ${
                    isCurrentActive 
                      ? 'w-2 h-2 bg-foreground shadow-[0_0_10px_rgba(250,246,240,0.8)] scale-110' 
                      : 'w-1.5 h-1.5 bg-foreground/20'
                  }`}
                />
              </div>

              {/* Click & Hover Target Area (Overlays the line and dot area) */}
              <a
                href={`#${section.id}`}
                className="absolute right-0 flex items-center justify-end cursor-pointer group"
                style={{
                  top: `${yCenter}px`,
                  transform: 'translateY(-50%)',
                  width: '64px',
                  height: '60px',
                }}
                onMouseEnter={() => setHoveredSection(section.id)}
                onMouseLeave={() => setHoveredSection(null)}
                aria-label={`Scroll to ${section.label}`}
              >
                {/* Visual hover cue on the active/inactive line segment area */}
                <div 
                  className={`w-1 h-8 mr-1 rounded-full transition-all duration-300 ${
                    isCurrentHovered && !isCurrentActive
                      ? 'bg-foreground/30 scale-x-125' 
                      : 'bg-transparent'
                  }`}
                />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
