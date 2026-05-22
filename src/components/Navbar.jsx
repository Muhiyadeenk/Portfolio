import { motion } from 'framer-motion';
import { Mail, Home, User, Cpu, Briefcase, MessageSquare } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact'];

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinkClass = (id) => `
    px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border border-transparent
    ${activeSection === id 
      ? 'bg-primary/20 text-primary border-primary/30 shadow-[0_0_15px_rgba(230,163,124,0.15)] font-bold' 
      : 'text-foreground/75 hover:bg-white/5 hover:text-foreground'
    }
  `;

  return (
    <>
      {/* Top Header Navbar */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 bg-gradient-to-b from-background/80 via-background/40 to-transparent backdrop-blur-[2px]"
      >
        <div className="text-foreground font-display text-sm sm:text-base md:text-lg tracking-wide font-black">
          Muhiyadeen <span className="text-primary mx-0.5 sm:mx-1">•</span> K
        </div>

        {/* Desktop Centered Symmetrical Navigation */}
        <div className="hidden md:flex items-center gap-1.5 bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10 shadow-lg">
          <a href="#hero" className={navLinkClass('hero')}>Home</a>
          <a href="#about" className={navLinkClass('about')}>About</a>
          <a href="#skills" className={navLinkClass('skills')}>Skills</a>
          <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center text-[#1A1412] font-black italic shadow-[0_0_15px_rgba(255,255,255,0.3)] mx-1">
            M
          </div>
          <a href="#projects" className={navLinkClass('projects')}>Projects</a>
          <a href="#contact" className={navLinkClass('contact')}>Contact</a>
        </div>

        {/* Right side contact links */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a 
            href="mailto:muhiyadeenkambran72@gmail.com"
            title="Email"
            className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-full text-sm font-medium text-foreground/80 bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:text-primary hover:border-primary/40 hover:shadow-[0_0_12px_rgba(230,163,124,0.2)] transition-all duration-300"
          >
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline ml-2">Email</span>
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer"
            title="LinkedIn"
            className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-full text-sm font-medium text-foreground/80 bg-white/5 backdrop-blur-md border border-white/10 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:shadow-[0_0_12px_rgba(10,102,194,0.2)] transition-all duration-300"
          >
            <FaLinkedin className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline ml-2">LinkedIn</span>
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noreferrer"
            title="GitHub"
            className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-full text-sm font-medium text-foreground/80 bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/30 hover:shadow-[0_0_12px_rgba(255,255,255,0.1)] transition-all duration-300"
          >
            <FiGithub className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline ml-2">GitHub</span>
          </a>
        </div>
      </motion.nav>

      {/* Mobile Floating Bottom Dock (Glassmorphic) */}
      <motion.div 
        initial={{ opacity: 0, y: 50, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ duration: 1, delay: 0.8 }}
        className="fixed bottom-6 left-1/2 z-50 flex md:hidden items-center gap-1.5 bg-[#030303]/75 backdrop-blur-lg rounded-full p-2 border border-white/10 shadow-2xl max-w-[90%] w-max"
      >
        <a 
          href="#hero" 
          className={`p-3 rounded-full transition-all duration-300 ${activeSection === 'hero' ? 'bg-primary text-background shadow-[0_0_10px_rgba(230,163,124,0.4)]' : 'text-foreground/75 hover:bg-white/10'}`}
          title="Home"
        >
          <Home className="w-5 h-5" />
        </a>
        <a 
          href="#about" 
          className={`p-3 rounded-full transition-all duration-300 ${activeSection === 'about' ? 'bg-primary text-background shadow-[0_0_10px_rgba(230,163,124,0.4)]' : 'text-foreground/75 hover:bg-white/10'}`}
          title="About"
        >
          <User className="w-5 h-5" />
        </a>
        <a 
          href="#skills" 
          className={`p-3 rounded-full transition-all duration-300 ${activeSection === 'skills' ? 'bg-primary text-background shadow-[0_0_10px_rgba(230,163,124,0.4)]' : 'text-foreground/75 hover:bg-white/10'}`}
          title="Skills"
        >
          <Cpu className="w-5 h-5" />
        </a>
        <a 
          href="#projects" 
          className={`p-3 rounded-full transition-all duration-300 ${activeSection === 'projects' ? 'bg-primary text-background shadow-[0_0_10px_rgba(230,163,124,0.4)]' : 'text-foreground/75 hover:bg-white/10'}`}
          title="Projects"
        >
          <Briefcase className="w-5 h-5" />
        </a>
        <a 
          href="#contact" 
          className={`p-3 rounded-full transition-all duration-300 ${activeSection === 'contact' ? 'bg-primary text-background shadow-[0_0_10px_rgba(230,163,124,0.4)]' : 'text-foreground/75 hover:bg-white/10'}`}
          title="Contact"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </motion.div>
    </>
  );
}
