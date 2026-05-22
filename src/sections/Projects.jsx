
import Tilt from 'react-parallax-tilt';
import { ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { BlurFade } from '@/components/ui/blur-fade';
import yathraaImg from '../assets/yathraa..png';
import ferrariImg from '../assets/Screenshot 2026-05-20 110231.png';
import portfolioImg from '../assets/image.png';
import { useState, useEffect } from 'react';

const leftAlignVariant = {
  hidden: { x: -30, opacity: 0, filter: 'blur(6px)' },
  visible: { x: 0, opacity: 1, filter: 'blur(0px)' }
};

const projects = [
  {
    title: 'Yathraa',
    description: 'A full-stack hotel and resort booking system designed for seamless property reservations and management.',
    tech: ['React', 'Python', 'Django', 'Tailwind CSS'],
    github: 'https://github.com/Muhiyadeenk/yatraa',
    demo: '#',
    image: yathraaImg,
  },
  {
    title: 'Ferrari Clone',
    description: 'A cinematic, high-fidelity Ferrari brand website clone featuring immersive video backgrounds, custom SVG speedometer dashboard, and premium automotive UI crafted in pure HTML, CSS & JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Muhiyadeenk/Ferrari',
    demo: 'https://muhiyadeenk.github.io/Ferrari/',
    image: ferrariImg,
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio website built from scratch with pure HTML, CSS & JavaScript — featuring smooth animations, a responsive layout, and a clean, professional design to showcase projects and skills.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Muhiyadeenk/mk',
    demo: 'https://muhiyadeenk.github.io/mk/',
    image: portfolioImg,
    fullWidth: true,
  },
];

export default function Projects() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="projects" className="relative w-full py-12 md:py-24 bg-background/80 z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <BlurFade 
          delay={0.1} 
          inView 
          variant={isMobile ? leftAlignVariant : undefined} 
          className="text-left md:text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary inline-block">
            Featured Projects
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl md:mx-auto">
            A selection of my best work, showcasing complex problem solving and beautiful UI implementation.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <BlurFade
              key={project.title}
              delay={0.2 + index * 0.1}
              inView
              className={project.fullWidth ? 'lg:col-span-2 flex justify-start md:justify-center w-full' : 'w-full'}
            >
              <Tilt
                tiltMaxAngleX={5}
                tiltMaxAngleY={5}
                scale={1.02}
                transitionSpeed={2000}
                className={project.fullWidth ? 'w-full max-w-2xl' : 'h-full'}
              >
                <div className="h-full glassmorphism rounded-2xl overflow-hidden border border-white/10 group relative flex flex-col">
                  {/* Image Container */}
                  <div className="relative w-full h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-background/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center gap-6">
                      <a href={project.github} className="p-3 bg-white/10 rounded-full hover:bg-primary hover:text-background transition-all duration-300">
                        <FiGithub className="w-6 h-6" />
                      </a>
                      <a href={project.demo} className="p-3 bg-white/10 rounded-full hover:bg-secondary hover:text-background transition-all duration-300">
                        <ExternalLink className="w-6 h-6" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-grow flex flex-col justify-between relative z-30 bg-gradient-to-b from-background/90 to-background/50 backdrop-blur-md">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-100 mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
