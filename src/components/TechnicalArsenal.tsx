import React, { useState } from 'react';
import { SKILLS } from '../data';
import { Terminal, Database, Settings, Search, CheckCircle2 } from 'lucide-react';

export const TechnicalArsenal: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'frontend' | 'backend' | 'infrastructure'>('all');

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const frontendSkills = filteredSkills.filter((s) => s.category === 'frontend');
  const backendSkills = filteredSkills.filter((s) => s.category === 'backend');
  const infrastructureSkills = filteredSkills.filter((s) => s.category === 'infrastructure');

  return (
    <section id="skills" className="py-24 px-5 md:px-6 max-w-[1280px] mx-auto relative">
      <div className="text-center mb-12">
        <span className="font-mono text-xs uppercase tracking-widest text-[#00d2ff] block mb-2">
          Capabilities & Tools
        </span>
        <h2 className="font-sora text-3xl md:text-4xl font-bold text-[#e5e1e4] mb-4">
          Technical Arsenal
        </h2>
        <p className="font-inter text-base text-[#bbc9cf] max-w-xl mx-auto">
          Comprehensive stack combining modern web frameworks with hands-on infrastructure reliability experience.
        </p>
      </div>

      {/* Interactive Search & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 max-w-4xl mx-auto bg-[#201f21]/60 p-3 rounded-2xl border border-white/10 backdrop-blur-md">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#00d2ff] text-[#001f28] font-bold shadow-md'
                : 'text-[#bbc9cf] hover:text-[#e5e1e4] hover:bg-white/5'
            }`}
          >
            All Arsenal
          </button>
          <button
            onClick={() => setSelectedCategory('frontend')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              selectedCategory === 'frontend'
                ? 'bg-[#00d2ff] text-[#001f28] font-bold shadow-md'
                : 'text-[#bbc9cf] hover:text-[#e5e1e4] hover:bg-white/5'
            }`}
          >
            Frontend
          </button>
          <button
            onClick={() => setSelectedCategory('backend')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              selectedCategory === 'backend'
                ? 'bg-[#edb1ff] text-[#320046] font-bold shadow-md'
                : 'text-[#bbc9cf] hover:text-[#e5e1e4] hover:bg-white/5'
            }`}
          >
            Backend
          </button>
          <button
            onClick={() => setSelectedCategory('infrastructure')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              selectedCategory === 'infrastructure'
                ? 'bg-white text-[#131315] font-bold shadow-md'
                : 'text-[#bbc9cf] hover:text-[#e5e1e4] hover:bg-white/5'
            }`}
          >
            Infrastructure
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#bbc9cf]" />
          <input
            type="text"
            placeholder="Search skill (e.g., React, Express)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-xs text-[#e5e1e4] placeholder-[#bbc9cf]/50 focus:outline-none focus:border-[#00d2ff]"
          />
        </div>
      </div>

      {/* Grid of 3 Skill Columns */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Frontend Card */}
        {(selectedCategory === 'all' || selectedCategory === 'frontend') && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden group border border-[#00d2ff]/20">
            <div className="absolute -right-4 -top-4 w-28 h-28 bg-[#00d2ff]/10 blur-3xl group-hover:bg-[#00d2ff]/25 transition-all" />

            <h3 className="font-sora text-xl font-bold text-[#00d2ff] mb-6 flex items-center gap-2.5">
              <Terminal size={22} className="text-[#00d2ff]" />
              <span>Frontend</span>
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {frontendSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-lg border border-[#00d2ff]/30 bg-white/5 hover:bg-[#00d2ff]/10 font-mono text-sm text-[#e5e1e4] flex items-center gap-2 transition-all hover:scale-105 cursor-default group/skill"
                  title={`${skill.name} - ${skill.experience}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-pulse" />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Backend Card */}
        {(selectedCategory === 'all' || selectedCategory === 'backend') && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden group border border-[#edb1ff]/20">
            <div className="absolute -right-4 -top-4 w-28 h-28 bg-[#edb1ff]/10 blur-3xl group-hover:bg-[#edb1ff]/25 transition-all" />

            <h3 className="font-sora text-xl font-bold text-[#edb1ff] mb-6 flex items-center gap-2.5">
              <Database size={22} className="text-[#edb1ff]" />
              <span>Backend</span>
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {backendSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-lg border border-[#edb1ff]/30 bg-white/5 hover:bg-[#edb1ff]/10 font-mono text-sm text-[#e5e1e4] flex items-center gap-2 transition-all hover:scale-105 cursor-default"
                  title={`${skill.name} - ${skill.experience}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#edb1ff] animate-pulse" />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Infrastructure Card */}
        {(selectedCategory === 'all' || selectedCategory === 'infrastructure') && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden group border border-white/20">
            <div className="absolute -right-4 -top-4 w-28 h-28 bg-white/10 blur-3xl group-hover:bg-white/20 transition-all" />

            <h3 className="font-sora text-xl font-bold text-[#e5e1e4] mb-6 flex items-center gap-2.5">
              <Settings size={22} className="text-[#e5e1e4]" />
              <span>Infrastructure</span>
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {infrastructureSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 font-mono text-sm text-[#e5e1e4] flex items-center gap-2 transition-all hover:scale-105 cursor-default"
                  title={`${skill.name} - ${skill.experience}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
