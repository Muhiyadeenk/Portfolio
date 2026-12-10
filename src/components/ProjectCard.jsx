import Tilt from 'react-parallax-tilt';
import { ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

export default function ProjectCard({ project }) {
  const hasLiveDemo = Boolean(project.demo && project.demo !== '#');
  const hasGitHub = Boolean(project.github && project.github !== '#');

  return (
    <Tilt
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      scale={1.02}
      transitionSpeed={2000}
      className="h-full w-full"
    >
      <div className="h-full glassmorphism rounded-2xl overflow-hidden border border-white/10 group relative flex flex-col">
        {/* Thumbnail */}
        <div className="relative w-full h-44 shrink-0 overflow-hidden">
          <div className="absolute inset-0 bg-background/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center gap-4">
            {hasGitHub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="p-2.5 bg-white/10 rounded-full hover:bg-primary hover:text-background transition-all duration-300"
              >
                <FiGithub className="w-5 h-5" />
              </a>
            )}
            {hasLiveDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
                className="p-2.5 bg-white/10 rounded-full hover:bg-secondary hover:text-background transition-all duration-300"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between relative z-30 bg-gradient-to-b from-background/90 to-background/50 backdrop-blur-md">
          <div>
            <h3 className="text-lg font-bold text-gray-100 mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Tilt>
  );
}
