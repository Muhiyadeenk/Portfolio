import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OrbitingSkills from '../components/OrbitingSkills';
import { BlurFade } from '@/components/ui/blur-fade';
import pythonImg from '../assets/Screenshot 2026-05-19 144247.png';
import reactImg from '../assets/react.svg';
import { 
  SiJavascript, SiHtml5, SiDjango, SiPostgresql, SiGit, SiGithub, SiPostman
} from 'react-icons/si';
import { DiCss3 } from 'react-icons/di';

const skillIcons = {
  'React.js': <img src={reactImg} alt="React" className="w-6 h-6 object-contain" />,
  'JavaScript': <SiJavascript className="w-6 h-6 text-[#F7DF1E]" />,
  'HTML5': <SiHtml5 className="w-6 h-6 text-[#E34F26]" />,
  'CSS3': <DiCss3 className="w-6 h-6 text-[#1572B6]" />,
  'Python': <img src={pythonImg} alt="Python" className="w-6 h-6 object-contain animate-pulse" style={{ animationDuration: '3s' }} />,
  'Django': <SiDjango className="w-6 h-6 text-[#092E20]" />,
  'Django REST Framework': <SiDjango className="w-6 h-6 text-[#092E20] opacity-80" />,
  'PostgreSQL': <SiPostgresql className="w-6 h-6 text-[#4169E1]" />,
  'Git': <SiGit className="w-6 h-6 text-[#F05032]" />,
  'GitHub': <SiGithub className="w-6 h-6 text-white" />,
  'Postman': <SiPostman className="w-6 h-6 text-[#FF6C37]" />,
};

const skillsData = {
  Frontend: [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
  ],
  Backend: [
    { name: 'Python', level: 90 },
    { name: 'Django', level: 88 },
    { name: 'Django REST Framework', level: 85 },
  ],
  Database: [
    { name: 'PostgreSQL', level: 80 },
  ],
  Tools: [
    { name: 'Git', level: 85 },
    { name: 'GitHub', level: 90 },
    { name: 'Postman', level: 80 },
  ],
  'Core Skills': [
    { name: 'REST API Development' },
    { name: 'Frontend-Backend Integration' },
    { name: 'CRUD Operations' },
    { name: 'Object-Oriented Programming' },
    { name: 'Data Structures' },
    { name: 'Performance Optimization' },
    { name: 'Responsive UI Development' },
  ],
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('Frontend');
  const tabs = Object.keys(skillsData);

  return (
    <section id="skills" className="relative w-full py-12 md:py-24 bg-background z-10 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text & Tabs */}
          <BlurFade delay={0.1} inView className="w-full">
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl font-display font-bold text-primary mb-6"
              >
                Skills
              </motion.h2>

            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              className="text-lg text-foreground/70 font-light mb-10 max-w-lg leading-relaxed"
            >
              Building scalable backend systems and immersive frontend experiences with modern web technologies.
            </motion.p>

            {/* Tabs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 text-sm ${
                    activeTab === tab 
                    ? 'bg-primary/20 text-primary border border-primary shadow-[0_0_15px_rgba(230,163,124,0.3)]' 
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </motion.div>

            {/* Skills List Grid */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={activeTab === 'Core Skills' ? "flex flex-wrap gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}
                >
                  {skillsData[activeTab].map((skill, index) => (
                    activeTab === 'Core Skills' ? (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        whileHover={{ scale: 1.05 }}
                        className="glassmorphism px-6 py-4 rounded-xl border border-white/5 hover:border-primary/40 text-sm font-semibold text-foreground/90 hover:text-primary transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(230,163,124,0.2)] flex items-center justify-center text-center cursor-default"
                      >
                        {skill.name}
                      </motion.div>
                    ) : (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="glassmorphism p-5 rounded-xl border border-white/5 hover:border-primary/30 group relative overflow-hidden transition-all duration-300"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="relative z-10 flex items-start gap-4">
                          {skillIcons[skill.name] && (
                            <div className="flex-shrink-0 p-2.5 bg-background/50 rounded-lg border border-white/5 group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-300 flex items-center justify-center w-11 h-11">
                              {skillIcons[skill.name]}
                            </div>
                          )}
                          <div className="flex-grow flex flex-col justify-center">
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="text-base font-bold text-foreground/90 group-hover:text-primary transition-colors">{skill.name}</h4>
                              <span className="text-xs font-bold text-primary/80">{skill.level}%</span>
                            </div>
                            {/* Progress Bar */}
                            <div className="w-full h-2 bg-background/80 rounded-full overflow-hidden border border-white/5 shadow-inner">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + (index * 0.1), duration: 1, ease: "easeOut" }}
                                className="h-full bg-primary relative rounded-full shadow-[0_0_10px_rgba(230,163,124,0.5)]"
                              >
                                <div className="absolute top-0 right-0 bottom-0 w-3 bg-white/60 blur-[2px] animate-pulse"></div>
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </BlurFade>

          {/* Right Column: Orbiting Skills Visualization */}
          <BlurFade delay={0.3} inView className="flex items-center justify-center lg:justify-end w-full mt-12 lg:mt-0">
            <OrbitingSkills />
          </BlurFade>

        </div>
      </div>
    </section>
  );
}
