import React from 'react';
import { ArrowDown, Code, Server, Terminal, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-5 md:px-6 max-w-[1280px] mx-auto pt-28 pb-16 relative"
    >
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column Text Content */}
        <div className="space-y-6 z-10">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-[#00d2ff]/30 text-[#00d2ff] text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,210,255,0.2)]">
            <span className="w-2 h-2 rounded-full bg-[#00d2ff] animate-ping" />
            <span>{PERSONAL_INFO.availability}</span>
          </div>

          {/* Main Title */}
          <h1 className="font-sora text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-[#47d6ff] to-[#edb1ff]">
              Amarjeet Kumar
            </span>{' '}
            <span className="inline-block animate-bounce origin-bottom hover:rotate-12 transition-transform cursor-pointer">
              👋
            </span>
          </h1>

          {/* Paragraph */}
          <p className="font-inter text-lg sm:text-xl text-[#bbc9cf] max-w-xl leading-relaxed font-normal">
            {PERSONAL_INFO.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              id="hero-view-projects-btn"
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-[#00d2ff] to-[#00677f] text-[#001f28] font-sora font-bold rounded-xl neon-glow-primary transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(0,210,255,0.35)] flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowDown size={18} />
            </a>

            <a
              id="hero-contact-btn"
              href="#contact"
              className="px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-md text-[#e5e1e4] font-sora font-bold rounded-xl transition-all duration-300 hover:bg-white/10 hover:border-[#edb1ff] neon-glow-secondary flex items-center gap-2"
            >
              <span>Get in Touch</span>
            </a>

            <button
              onClick={onOpenResume}
              className="px-6 py-4 border border-[#00d2ff]/30 text-[#00d2ff] hover:bg-[#00d2ff]/10 font-mono text-sm rounded-xl transition-colors hidden sm:flex items-center gap-2"
            >
              <Sparkles size={16} />
              <span>Interactive CV</span>
            </button>
          </div>

          {/* Key Skill Highlights */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-3 max-w-lg">
            <div className="flex items-center gap-2 text-xs font-mono text-[#bbc9cf]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff]" />
              <span>Full-Stack Dev</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#bbc9cf]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#edb1ff]" />
              <span>IT Support Exp</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#bbc9cf]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#47d6ff]" />
              <span>MERN Stack</span>
            </div>
          </div>
        </div>

        {/* Right Column Profile Frame */}
        <div className="relative flex justify-center items-center py-6">
          {/* Radial Aura Background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00d2ff]/20 to-[#edb1ff]/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 group">
            {/* Outer Glowing Circle Frame */}
            <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1 bg-gradient-to-b from-[#00d2ff] via-[#47d6ff]/40 to-[#edb1ff] shadow-[0_0_50px_rgba(0,210,255,0.25)] neon-glow-primary transition-transform duration-500 group-hover:scale-105">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#1c1b1d] relative">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={`${PERSONAL_INFO.name} - Full-Stack Developer`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#131315]/80 via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Floating Info Tag 1 */}
            <div className="absolute -top-2 -left-4 glass-card px-4 py-2 rounded-xl border border-[#00d2ff]/30 text-xs font-mono text-[#a5e7ff] flex items-center gap-2 shadow-lg backdrop-blur-xl animate-pulse">
              <Code size={14} className="text-[#00d2ff]" />
              <span>MERN Stack</span>
            </div>

            {/* Floating Info Tag 2 */}
            <div className="absolute -bottom-2 -right-4 glass-card px-4 py-2 rounded-xl border border-[#edb1ff]/30 text-xs font-mono text-[#edb1ff] flex items-center gap-2 shadow-lg backdrop-blur-xl">
              <Server size={14} className="text-[#edb1ff]" />
              <span>Infrastructure Ready</span>
            </div>

            {/* Floating Info Tag 3 */}
            <div className="absolute top-1/2 -right-8 glass-card px-3 py-1.5 rounded-lg border border-white/20 text-[11px] font-mono text-[#e5e1e4] flex items-center gap-1.5 shadow-lg hidden lg:flex">
              <Terminal size={12} className="text-[#00d2ff]" />
              <span>IT Support 6 Mos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
