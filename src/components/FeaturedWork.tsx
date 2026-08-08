import React from 'react';
import { PROJECTS } from '../data';
import { Project, ModalType } from '../types';
import { ArrowRight, ExternalLink, Code2, Play, Eye } from 'lucide-react';

interface FeaturedWorkProps {
  onSelectProject: (project: Project, modalType: ModalType) => void;
}

export const FeaturedWork: React.FC<FeaturedWorkProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      className="py-20 px-5 md:px-8 max-w-[1280px] mx-auto bg-[#0e0e10]/80 rounded-[2.5rem] border border-white/10 my-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
    >
      {/* Glow accent */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00d2ff]/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="text-center mb-16 relative z-10">
        <span className="font-mono text-xs uppercase tracking-widest text-[#00d2ff] block mb-2">
          Portfolio Spotlight
        </span>
        <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5e1e4] mb-4">
          Featured Work
        </h2>
        <div className="h-1.5 w-24 bg-[#00d2ff] mx-auto rounded-full shadow-[0_0_15px_rgba(0,210,255,0.8)]" />
      </div>

      {/* Grid of Projects */}
      <div className="grid md:grid-cols-3 gap-8 relative z-10">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="glass-card group rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-500 hover:-translate-y-3 hover:border-[#00d2ff]/40 shadow-xl"
          >
            {/* Image Container */}
            <div className="h-60 sm:h-64 overflow-hidden relative group/img">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131315] via-[#131315]/40 to-transparent opacity-90 transition-opacity group-hover:opacity-70" />

              {/* Quick Preview Badge overlay */}
              <div className="absolute top-4 right-4 glass-card px-3 py-1.5 rounded-xl border border-white/20 text-xs font-mono text-[#00d2ff] flex items-center gap-1.5 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye size={14} />
                <span>Interactive</span>
              </div>
            </div>

            {/* Content Container */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-sora text-2xl font-bold text-[#e5e1e4] mb-2 group-hover:text-[#00d2ff] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#bbc9cf] font-inter text-sm md:text-base leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className={`px-3 py-1 rounded-full font-mono text-xs border ${
                        tagIdx === 0
                          ? 'border-[#00d2ff]/40 bg-[#00d2ff]/10 text-[#00d2ff]'
                          : tagIdx === 1
                          ? 'border-[#edb1ff]/40 bg-[#edb1ff]/10 text-[#edb1ff]'
                          : 'border-white/20 bg-white/5 text-[#bbc9cf]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link Button */}
              <button
                onClick={() => onSelectProject(project, project.actionType)}
                className="w-full py-3.5 px-4 rounded-xl glass-card border border-[#00d2ff]/30 text-[#00d2ff] font-sora font-bold text-sm flex items-center justify-center gap-2 group/btn hover:bg-[#00d2ff] hover:text-[#001f28] transition-all duration-300 shadow-md"
              >
                <span>{project.actionLabel}</span>
                {project.actionType === 'case-study' && (
                  <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                )}
                {project.actionType === 'live-demo' && (
                  <ExternalLink size={18} className="group-hover/btn:scale-110 transition-transform" />
                )}
                {project.actionType === 'music-player' && (
                  <Play size={18} className="group-hover/btn:scale-110 transition-transform" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
