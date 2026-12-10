import { useState, useEffect } from 'react';
import { BlurFade } from '@/components/ui/blur-fade';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

const leftAlignVariant = {
  hidden: { x: -30, opacity: 0, filter: 'blur(6px)' },
  visible: { x: 0, opacity: 1, filter: 'blur(0px)' },
};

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
          className="text-left md:text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary inline-block">
            Featured Projects
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl md:mx-auto">
            A selection of my best work, showcasing complex problem solving and beautiful UI implementation.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <BlurFade
              key={project.title}
              delay={0.1 + (index % 3) * 0.08}
              inView
              className="w-full h-full"
            >
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
