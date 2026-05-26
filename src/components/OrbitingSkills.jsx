import { useEffect, useState, memo } from 'react';
import { SiDjango } from 'react-icons/si';
import pythonImg from '../assets/Screenshot 2026-05-19 144247.png';

// --- Improved SVG Icon Components ---
const iconComponents = {
  html: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" fill="#E34F26"/>
      </svg>
    ),
    color: '#E34F26'
  },
  css: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.751L12 19.351l5.379-1.443.744-8.157z" fill="#1572B6"/>
      </svg>
    ),
    color: '#1572B6'
  },
  python: {
    component: () => (
      <img src={pythonImg} alt="Python Logo" className="w-full h-full object-contain" />
    ),
    color: '#FFE052'
  },
  javascript: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect width="24" height="24" fill="#F7DF1E"/>
        <path d="M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="#323330"/>
      </svg>
    ),
    color: '#F7DF1E'
  },
  react: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <circle cx="12" cy="12" r="2.05" fill="#61DAFB"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/>
        </g>
      </svg>
    ),
    color: '#61DAFB'
  },
  django: {
    component: () => (
      <SiDjango className="w-full h-full text-[#092E20]" />
    ),
    color: '#092E20'
  }
};

// --- Memoized Icon Component ---
const SkillIcon = memo(({ type }) => {
  const IconComponent = iconComponents[type]?.component;
  return IconComponent ? <IconComponent /> : null;
});
SkillIcon.displayName = 'SkillIcon';

// --- Configuration for the Orbiting Skills ---
const skillsConfig = [
  // Inner Orbit
  { 
    id: 'html',
    orbitRadius: 110, 
    size: 40, 
    speed: 1, 
    iconType: 'html', 
    phaseShift: 0, 
    glowColor: 'primary',
    label: 'HTML5'
  },
  { 
    id: 'css',
    orbitRadius: 110, 
    size: 40, 
    speed: 1, 
    iconType: 'css', 
    phaseShift: (2 * Math.PI) / 3, 
    glowColor: 'primary',
    label: 'CSS3'
  },
  { 
    id: 'javascript',
    orbitRadius: 110, 
    size: 40, 
    speed: 1, 
    iconType: 'javascript', 
    phaseShift: (4 * Math.PI) / 3, 
    glowColor: 'primary',
    label: 'JavaScript'
  },
  // Outer Orbit
  { 
    id: 'react',
    orbitRadius: 200, 
    size: 50, 
    speed: -0.6, 
    iconType: 'react', 
    phaseShift: 0, 
    glowColor: 'accent',
    label: 'React'
  },
  { 
    id: 'django',
    orbitRadius: 200, 
    size: 50, 
    speed: -0.6, 
    iconType: 'django', 
    phaseShift: (2 * Math.PI) / 3, 
    glowColor: 'accent',
    label: 'Django'
  },
  { 
    id: 'python',
    orbitRadius: 200, 
    size: 45, 
    speed: -0.6, 
    iconType: 'python', 
    phaseShift: (4 * Math.PI) / 3, 
    glowColor: 'accent',
    label: 'Python'
  },
];
// --- Memoized Orbiting Skill Component ---
const OrbitingSkill = memo(({ config, angle, scale }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, iconType, label } = config;

  const currentRadius = orbitRadius * scale;
  const currentSize = size * scale;

  const x = Math.cos(angle) * currentRadius;
  const y = Math.sin(angle) * currentRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${currentSize}px`,
        height: `${currentSize}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-2 bg-[#1A1412]/90 backdrop-blur-md
          rounded-full flex items-center justify-center border border-white/10
          transition-all duration-300 cursor-pointer
          ${isHovered ? 'scale-125 shadow-[0_0_20px_rgba(230,163,124,0.4)]' : 'shadow-lg hover:shadow-xl'}
        `}
      >
        <SkillIcon type={iconType} />
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1A1412]/95 border border-primary/30 backdrop-blur-sm rounded text-xs text-foreground whitespace-nowrap pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';

// --- Optimized Orbit Path Component ---
const GlowingOrbitPath = memo(({ radius, glowColor = 'primary', animationDelay = 0, scale }) => {
  const glowColors = {
    primary: {
      primary: 'rgba(230, 163, 124, 0.4)',  // Theme primary
      secondary: 'rgba(230, 163, 124, 0.15)',
      border: 'rgba(230, 163, 124, 0.3)'
    },
    accent: {
      primary: 'rgba(255, 255, 255, 0.2)', // Soft white accent
      secondary: 'rgba(255, 255, 255, 0.05)',
      border: 'rgba(255, 255, 255, 0.15)'
    }
  };

  const colors = glowColors[glowColor] || glowColors.primary;
  const currentRadius = radius * scale;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${currentRadius * 2}px`,
        height: `${currentRadius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      {/* Glowing background */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 40%, ${colors.secondary} 80%, ${colors.primary} 100%)`,
          boxShadow: `0 0 40px ${colors.primary}, inset 0 0 40px ${colors.secondary}`,
          animation: 'pulse 4s ease-in-out infinite',
          animationDelay: `${animationDelay}s`,
        }}
      />

      {/* Static ring for depth */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 0 15px ${colors.secondary}`,
        }}
      />
    </div>
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';

// --- Main Component ---
export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 360) {
        setScale(0.42);
      } else if (width < 420) {
        setScale(0.48);
      } else if (width < 520) {
        setScale(0.56);
      } else if (width < 640) {
        setScale(0.65);
      } else if (width < 768) {
        setScale(0.75);
      } else if (width < 1024) {
        setScale(0.85);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId;
    let lastTime = performance.now();

    const animate = (currentTime) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime(prevTime => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbitConfigs = [
    { radius: 110, glowColor: 'primary', delay: 0 },
    { radius: 200, glowColor: 'accent', delay: 1.5 }
  ];

  // Outer orbit (200px) + largest icon half (25px) + small buffer (10px) = 235px
  // Total diameter = 235 * 2 = 470px — scale this so container always contains everything
  const containerSize = Math.round((200 + 35) * 2 * scale);

  return (
    <div className="w-full flex items-center justify-center">
      <div 
        className="relative flex items-center justify-center overflow-hidden rounded-full"
        style={{ width: `${containerSize}px`, height: `${containerSize}px` }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        
        {/* Central "Code" Icon with enhanced glow matching theme */}
        <div 
          className="bg-background border border-white/10 rounded-full flex items-center justify-center z-10 relative shadow-2xl glassmorphism transition-all duration-300"
          style={{
            width: `${96 * scale}px`,
            height: `${96 * scale}px`,
          }}
        >
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse"></div>
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="relative z-10 text-primary">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width={40 * scale} 
              height={40 * scale} 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        {/* Render glowing orbit paths */}
        {orbitConfigs.map((config) => (
          <GlowingOrbitPath
            key={`path-${config.radius}`}
            radius={config.radius}
            glowColor={config.glowColor}
            animationDelay={config.delay}
            scale={scale}
          />
        ))}

        {/* Render orbiting skill icons */}
        {skillsConfig.map((config) => {
          const angle = time * config.speed + (config.phaseShift || 0);
          return (
            <OrbitingSkill
              key={config.id}
              config={config}
              angle={angle}
              scale={scale}
            />
          );
        })}
      </div>
    </div>
  );
}
