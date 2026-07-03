import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { projects } from "../data";

// Helper Component for mouse-tracking glow card
interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
}

const GlowCard = ({ children, className = "" }: GlowCardProps) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden bento-card ${className}`}
    >
      {/* Cursor tracking glow highlight ring */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0 glow-ring"
          style={{
            "--mouse-x": `${coords.x}px`,
            "--mouse-y": `${coords.y}px`,
          } as React.CSSProperties}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="section-container">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
              Featured Work
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">
              A selection of tools, services, and architectures I've designed and shipped.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-450 font-mono mt-4 md:mt-0 uppercase">
            <Code2 size={16} className="text-primary-500" /> Hover cards for system telemetry
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
            >
              <GlowCard className="h-full flex flex-col justify-between !p-5">
                
                {/* Image panel */}
                <div>
                  <div className="mb-5 h-44 bg-gray-150 dark:bg-gray-800 rounded-xl overflow-hidden relative group/img border border-gray-200/50 dark:border-gray-700/50 shadow-inner">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100/40 to-indigo-100/40 dark:from-gray-800/40 dark:to-gray-700/40">
                        <div className="text-4xl opacity-30 select-none">⚙️</div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight group-hover:text-primary-500 transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-gray-200/60 dark:bg-gray-800/80 border border-gray-350 dark:border-gray-750 text-gray-750 dark:text-gray-300 rounded-md text-[10px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-750 text-gray-700 dark:text-gray-300 rounded-lg hover:border-gray-400 dark:hover:border-gray-600 hover:shadow-xs transition-all duration-200 flex-1 justify-center"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>

                    {project.liveDemoLink && (
                      <a
                        href={project.liveDemoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-primary-650 hover:bg-primary-600 text-white rounded-lg hover:shadow-md hover:shadow-primary-500/10 transition-all duration-200 flex-1 justify-center"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </GlowCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
