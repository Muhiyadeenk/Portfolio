import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import LightRays from '../components/ui/LightRays';
import { BlurFade } from '@/components/ui/blur-fade';

const TITLES = [
  "Full Stack Developer",
  "Python Developer",
  "React Developer",
  "Django Developer",
  "AI Trainer"
];

const leftAlignVariant = {
  hidden: { x: -30, opacity: 0, filter: 'blur(6px)' },
  visible: { x: 0, opacity: 1, filter: 'blur(0px)' }
};

export default function Hero() {
  const heroRef = useRef(null);
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % TITLES.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={heroRef} className="relative w-full min-h-0 md:min-h-screen overflow-hidden bg-background flex items-center py-12 md:py-0">
      
      {/* LightRays Dynamic WebGL Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#E6A37C" // Matching the theme's primary color
          raysSpeed={1.5}
          lightSpread={1.0}
          rayLength={1.4}
          pulsating={true}
          followMouse={true}
          mouseInfluence={0.15}
          noiseAmount={0.05}
          distortion={0.06}
          className="absolute inset-0 w-full h-full opacity-60"
        />
        {/* Subtle noise grain and gradient overlay to blend into background */}
        <div className="absolute inset-0 bg-grain opacity-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none"></div>
      </div>

      {/* Main Content Container - Expanded Single Column Left-Aligned */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col items-start pt-16 md:pt-24 pb-8 md:pb-12">
        
        {/* Text Content */}
        <div className="w-full max-w-3xl flex flex-col items-start text-left z-20">
          
          <BlurFade delay={0.1} inView variant={leftAlignVariant}>
            <h3 className="text-xl md:text-2xl font-black text-primary/90 mb-3 tracking-wide uppercase drop-shadow-md">
              Hello, It's Me
            </h3>
          </BlurFade>

          <BlurFade delay={0.2} inView variant={leftAlignVariant}>
            <h1 className="text-4xl xs:text-5xl sm:text-7xl lg:text-8xl font-display font-black tracking-tighter text-foreground mb-4 drop-shadow-lg leading-none uppercase">
              Muhiyadeen K
            </h1>
          </BlurFade>
          
          <BlurFade delay={0.3} inView variant={leftAlignVariant}>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-6 w-full">
              <span>And I'm a</span>
              <div className="h-10 sm:h-12 flex items-center justify-start overflow-hidden min-w-[200px] xs:min-w-[240px] sm:min-w-[320px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={titleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="text-primary font-black drop-shadow-[0_0_15px_rgba(230,163,124,0.5)] whitespace-nowrap block text-left"
                  >
                    {TITLES[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </BlurFade>

          <BlurFade delay={0.4} inView variant={leftAlignVariant}>
            <p className="text-white font-extrabold text-lg sm:text-xl lg:text-2xl max-w-2xl mb-8 leading-relaxed drop-shadow-sm">
              I build scalable modern web applications with clean UI, powerful backend systems, and seamless user experiences.
            </p>
          </BlurFade>

          {/* Social Icons */}
          <BlurFade delay={0.5} inView variant={leftAlignVariant}>
            <div className="flex gap-4 mb-8 justify-start">
              {[
                { icon: FaGithub, link: "#" },
                { icon: FaTwitter, link: "#" },
                { icon: FaLinkedin, link: "#" },
                { icon: FaEnvelope, link: "#" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.link}
                  className="w-10 h-10 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-background transition-all hover:scale-110 hover:-translate-y-1 shadow-[0_0_15px_rgba(230,163,124,0.3)]"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </BlurFade>

          {/* Buttons */}
          <BlurFade delay={0.6} inView variant={leftAlignVariant}>
            <div className="flex flex-wrap justify-start gap-4">
              <button 
                onClick={scrollToProjects}
                className="px-8 py-3 bg-primary text-background font-black text-sm uppercase tracking-wider rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(230,163,124,0.6)]"
              >
                View Projects
              </button>
              <button 
                onClick={scrollToContact}
                className="px-8 py-3 glassmorphism text-foreground font-black text-sm uppercase tracking-wider rounded-full border border-white/20 hover:bg-white/10 transition-all hover:scale-105 active:scale-95"
              >
                Contact Me
              </button>
            </div>
          </BlurFade>
        </div>

      </div>
    </section>
  );
}
