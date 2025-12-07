import { useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  highlights: string[];
  accuracy?: string;
  color: 'primary' | 'accent' | 'gold' | 'ender' | 'secondary';
}

const ProjectCard = ({
  title,
  shortDesc,
  fullDesc,
  image,
  technologies,
  githubUrl,
  highlights,
  accuracy,
  color,
}: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const colorClasses = {
    primary: 'border-primary bg-primary/10 text-primary',
    accent: 'border-accent bg-accent/10 text-accent',
    gold: 'border-gold bg-gold/10 text-gold',
    ender: 'border-ender bg-ender/10 text-ender',
    secondary: 'border-secondary bg-secondary/10 text-secondary-foreground',
  };

  const glowClasses = {
    primary: 'glow-green',
    accent: 'glow-diamond',
    gold: 'glow-gold',
    ender: 'shadow-[0_0_30px_hsl(280,60%,45%,0.5)]',
    secondary: 'shadow-[0_0_20px_hsl(30,50%,35%,0.4)]',
  };

  return (
    <>
      <div
        className={`project-card minecraft-block bg-card cursor-pointer overflow-hidden ${
          isHovered ? glowClasses[color] : ''
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsModalOpen(true)}
        style={{
          borderRadius: isHovered ? '12px' : '0px',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? 'scale-110 blur-0' : 'pixelated scale-100'
            }`}
            style={{
              filter: isHovered ? 'none' : 'contrast(1.1) saturate(1.2)',
              imageRendering: isHovered ? 'auto' : 'pixelated',
            }}
          />
          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent transition-opacity duration-300 ${
              isHovered ? 'opacity-80' : 'opacity-40'
            }`}
          />
          
          {/* Accuracy Badge */}
          {accuracy && (
            <div className={`absolute top-3 right-3 px-2 py-1 ${colorClasses[color]} border-2 font-pixel text-xs`}>
              {accuracy}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className={`font-pixel text-xl text-${color} mb-2`}>{title}</h3>
          <p className="font-silkscreen text-xs text-muted-foreground mb-4 line-clamp-2">
            {shortDesc}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1 mb-4">
            {technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-muted font-pixel text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 4 && (
              <span className="px-2 py-0.5 bg-muted font-pixel text-xs text-muted-foreground">
                +{technologies.length - 4}
              </span>
            )}
          </div>

          {/* View More Indicator */}
          <div className="flex items-center justify-between">
            <span className="font-pixel text-xs text-muted-foreground">
              {isHovered ? 'Click to explore' : 'Hover to preview'}
            </span>
            <ExternalLink size={16} className={`text-${color}`} />
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="minecraft-block bg-card max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-pixel-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative h-56">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 minecraft-block bg-destructive flex items-center justify-center text-destructive-foreground"
              >
                <X size={16} />
              </button>
              <h2 className={`absolute bottom-4 left-4 font-pixel text-2xl md:text-3xl text-${color}`}>
                {title}
              </h2>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              <p className="font-silkscreen text-sm text-foreground leading-relaxed">
                {fullDesc}
              </p>

              {/* Highlights */}
              <div>
                <h4 className="font-pixel text-lg text-gold mb-3">Key Achievements</h4>
                <ul className="space-y-2">
                  {highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="font-silkscreen text-xs text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary">{'>'}</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-pixel text-lg text-accent mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 ${colorClasses[color]} border-2 font-pixel text-xs`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {githubUrl && (
                <div className="pt-4 border-t-2 border-border">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="minecraft-btn font-pixel text-foreground inline-flex items-center gap-2"
                  >
                    <Github size={16} />
                    View on GitHub
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
