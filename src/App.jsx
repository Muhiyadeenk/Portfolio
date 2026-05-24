import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import ScrollSpy from './components/ScrollSpy';
import Hero from './sections/Hero';
import Lenis from '@studio-freight/lenis';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Dynamic increment to mimic real loading stages
      if (currentProgress < 30) {
        currentProgress += Math.floor(Math.random() * 8) + 2;
      } else if (currentProgress < 75) {
        currentProgress += Math.floor(Math.random() * 4) + 1;
      } else if (currentProgress < 99) {
        currentProgress += 1;
      } else {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(onComplete, 500); // Let the 100% state hold briefly before opening
      }
      setProgress(Math.min(currentProgress, 100));
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ y: 0 }}
      exit={{ y: "-100vh" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030303]"
    >
      <div className="flex flex-col items-center gap-10">
        {/* Name Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl text-white flex items-baseline gap-3 md:gap-5"
        >
          <span className="font-display font-black tracking-tight">Muhiyadeen</span>
          <span className="font-serif italic font-light tracking-wide text-primary">K.</span>
        </motion.div>

        {/* Loading Progress Bar & Percentage */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-64 sm:w-80 flex flex-col gap-3 items-center"
        >
          {/* Progress Bar Track */}
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-75 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
          
          {/* Countdown & Details */}
          <div className="w-full flex justify-between text-[10px] font-mono tracking-widest text-white/40 uppercase">
            <span>Loading Experience</span>
            <span className="text-white/80 font-bold">{progress}%</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Global click listener for smooth scroll anchor links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a');
      if (!target) return;
      const href = target.getAttribute('href');
      if (href && href.startsWith('#')) {
        const id = href.substring(1);
        const element = document.getElementById(id || 'hero');
        if (element) {
          e.preventDefault();
          lenis.scrollTo(element, { offset: 0, duration: 1.5 });
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      window.lenis = null;
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="bg-background text-gray-200 min-h-screen selection:bg-primary/30 selection:text-white">
      <CustomCursor />
      
      <AnimatePresence>
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <ScrollSpy />
            <Hero />
            <div className="section-divider" />
            <About />
            <div className="section-divider" />
            <Skills />
            <div className="section-divider" />
            <Projects />
            <div className="section-divider" />
            <Contact />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
