import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, Server, Layout, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import profileImg from '../assets/mk.jpeg';
import { BlurFade } from '@/components/ui/blur-fade';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const textVariants = {
    hidden: { opacity: 0, x: -50, filter: 'blur(10px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 50, filter: 'blur(10px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
  };

  const cardContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9, filter: 'blur(5px)' },
    visible: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="about" ref={containerRef} className="relative w-full py-12 md:py-24 flex items-center bg-background z-10">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Text Content (Left) */}
          <BlurFade delay={0.1} inView className="lg:col-span-7">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              className="flex flex-col space-y-8"
            >
              <motion.h2 
                variants={textVariants}
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tighter"
              >
                <span className="text-primary">About</span> Me
              </motion.h2>
              
              <motion.div variants={textVariants} className="space-y-6 text-lg text-foreground/70 font-light leading-relaxed max-w-2xl">
                <p>
                  I'm a <span className="text-primary font-medium">Full Stack Developer and AI Trainer</span> passionate about building scalable, high-performance web applications and exploring emerging technologies. With expertise in Python, Django, React.js, and PostgreSQL, I transform ideas into powerful digital solutions.
                </p>
                <p>
                  I specialize in REST API development, database management, AI integration, and modern UI/UX. Alongside software development, I train students in AI tools and technologies, inspiring innovation and practical learning.
                </p>
              </motion.div>
              
              <motion.div 
                variants={cardContainerVariants}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6"
              >
                {[
                  { icon: Layout, title: "Modern UI/UX" },
                  { icon: Server, title: "REST API Development" },
                  { icon: ShieldCheck, title: "Scalable Systems" },
                  { icon: Code, title: "Maintainable Code" },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="group relative p-5 rounded-2xl glassmorphism border border-white/5 hover:border-primary/40 transition-all duration-500 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(230,163,124,0.3)] transition-all duration-500">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-semibold text-foreground/90 group-hover:text-foreground transition-colors">{item.title}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </BlurFade>

          {/* Visual Content (Right) */}
          <BlurFade delay={0.3} inView className="lg:col-span-5 relative h-[450px] sm:h-[550px] lg:h-[600px] w-full flex items-center justify-center mt-12 lg:mt-0">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              variants={imageVariants}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Image Container with Parallax */}
              <motion.div 
                style={{ y: y1 }}
                className="relative w-[85%] md:w-[70%] lg:w-[90%] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10 pointer-events-none"></div>
                <img 
                  src={profileImg} 
                  alt="Muhiyadeen K" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
              </motion.div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
