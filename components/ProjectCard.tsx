
import React, { useRef, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Project } from '../types';

interface Props {
  project: Project;
}

const ProjectCard: React.FC<Props> = ({ project }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleParallax = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far the card is from the center of the viewport
      // If the card is in the center, percentage is 0.
      // If it's at the bottom, it's positive. If it's at the top, it's negative.
      const cardCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const distanceFromCenter = cardCenter - viewportCenter;
      
      // We apply a small multiplier (0.05) to keep it subtle
      setOffset(distanceFromCenter * 0.05);
    };

    window.addEventListener('scroll', handleParallax, { passive: true });
    // Initial call to set position
    handleParallax();

    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  useEffect(() => {
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <div 
      ref={containerRef}
      className="group relative glass rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:shadow-[0_20px_80px_-20px_rgba(59,130,246,0.15)] border border-gray-200 dark:border-white/5 hover:border-blue-500/30"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={project.image} 
          alt={project.title} 
          onClick={() => setIsModalOpen(true)}
          className="w-full h-full object-cover absolute top-0 left-0 transition-transform duration-1000 group-hover:scale-110 cursor-pointer"
          style={{ 
            transform: `translateY(${offset}px) scale(1.2)`, // scale(1.2) ensures no empty spaces when moving
            height: '120%', // Make image taller than container to allow room for movement
            top: '-10%' // Center the taller image
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/50 dark:from-[#0a0a0a] via-white/20 dark:via-[#0a0a0a]/20 to-transparent z-10"></div>
        
        {/* Category Badge */}
        <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full glass border border-gray-300 dark:border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 z-20">
          {project.category}
        </div>
      </div>
      
      <div className="p-10 relative z-20 bg-white/40 dark:bg-[#0a0a0a]/40 backdrop-blur-sm">
        <h3 className="text-3xl font-black mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight text-gray-900 dark:text-white">{project.title}</h3>
        <p className="text-gray-700 dark:text-gray-400 text-sm mb-8 leading-relaxed font-light">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tech.map(t => (
            <span key={t} className="text-[9px] font-bold tracking-widest uppercase bg-gray-200 dark:bg-white/5 px-3 py-1.5 rounded-lg text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-white/10 group-hover:border-blue-500/20 transition-colors">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button 
            className="flex items-center gap-3 text-xs font-black uppercase tracking-widest group/btn py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-lg px-2"
            aria-label={`View architecture specifications for ${project.title}`}
          >
            Architecture Specs
            <div className="w-8 h-8 rounded-full border border-gray-300 dark:border-white/10 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:border-blue-600 transition-all">
              <i className="fa-solid fa-arrow-right text-[10px] transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true"></i>
            </div>
          </button>
          
          <div className="flex -space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full glass border border-gray-300 dark:border-white/20 flex items-center justify-center hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="View on Github"
            >
              <i className="fa-brands fa-github text-sm" aria-hidden="true"></i>
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full glass border border-gray-300 dark:border-white/20 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Visit Live Demo"
            >
              <i className="fa-solid fa-link text-sm" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Image Modal/Lightbox - Using Portal */}
      {isModalOpen && createPortal(
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-fadeIn flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full h-full flex items-center justify-center animate-zoomIn"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={project.image}
              alt={project.title}
              className="max-w-[95vw] max-h-[90vh] object-contain"
            />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all z-10 cursor-pointer"
              aria-label="Close image viewer"
            >
              <i className="fa-solid fa-xmark text-2xl" aria-hidden="true"></i>
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default ProjectCard;
