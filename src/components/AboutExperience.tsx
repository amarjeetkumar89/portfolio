import React, { useState } from 'react';
import { EXPERIENCES, PERSONAL_INFO } from '../data';
import { Server, Terminal, ShieldCheck, Cpu, Database, Layout } from 'lucide-react';

export const AboutExperience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'support' | 'dev'>('all');

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (activeTab === 'all') return true;
    return exp.type === activeTab;
  });

  return (
    <section id="about" className="py-24 px-5 md:px-6 max-w-[1280px] mx-auto relative">
      <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: About Narrative & Quote */}
        <div className="md:col-span-5 space-y-6 md:sticky md:top-28">
          <div className="inline-block px-3 py-1 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 text-[#00d2ff] font-mono text-xs uppercase tracking-widest">
            Background & Philosophy
          </div>

          <h2 className="font-sora text-3xl md:text-4xl font-bold text-[#00d2ff] leading-tight">
            From Support to Architecture
          </h2>

          <p className="font-inter text-base text-[#bbc9cf] leading-relaxed">
            {PERSONAL_INFO.aboutText}
          </p>

          {/* Quote Block */}
          <div className="p-6 glass-card rounded-xl border-l-4 border-[#00d2ff] bg-gradient-to-r from-[#00d2ff]/5 to-transparent relative overflow-hidden group">
            <div className="absolute top-2 right-2 text-[#00d2ff]/10 font-sora text-6xl select-none font-bold">
              “
            </div>
            <p className="font-inter text-base italic text-[#e5e1e4] leading-relaxed relative z-10">
              {PERSONAL_INFO.quote}
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="glass-card p-4 rounded-xl border border-white/10">
              <div className="text-2xl font-sora font-bold text-[#00d2ff]">6 Months</div>
              <div className="text-xs font-mono text-[#bbc9cf] mt-1">IT Support Field Exp</div>
            </div>
            <div className="glass-card p-4 rounded-xl border border-white/10">
              <div className="text-2xl font-sora font-bold text-[#edb1ff]">MERN</div>
              <div className="text-xs font-mono text-[#bbc9cf] mt-1">Full-Stack Stack</div>
            </div>
          </div>
        </div>

        {/* Right Column: Experience Cards */}
        <div className="md:col-span-7 space-y-6" id="experience">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-sora text-2xl font-semibold text-[#e5e1e4] flex items-center gap-2">
              <Terminal className="text-[#00d2ff]" size={24} />
              <span>Career Roadmap</span>
            </h3>

            {/* Filter Toggle */}
            <div className="flex bg-[#201f21] p-1 rounded-xl border border-white/10 text-xs font-mono">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  activeTab === 'all'
                    ? 'bg-[#00d2ff] text-[#001f28] font-bold'
                    : 'text-[#bbc9cf] hover:text-[#e5e1e4]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  activeTab === 'support'
                    ? 'bg-[#00d2ff] text-[#001f28] font-bold'
                    : 'text-[#bbc9cf] hover:text-[#e5e1e4]'
                }`}
              >
                IT Support
              </button>
              <button
                onClick={() => setActiveTab('dev')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  activeTab === 'dev'
                    ? 'bg-[#00d2ff] text-[#001f28] font-bold'
                    : 'text-[#bbc9cf] hover:text-[#e5e1e4]'
                }`}
              >
                Full-Stack
              </button>
            </div>
          </div>

          {filteredExperiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-6 sm:p-8 rounded-2xl group relative overflow-hidden transition-all duration-300 hover:translate-x-1"
            >
              {/* Subtle top indicator line */}
              <div
                className={`absolute top-0 left-0 w-full h-1 ${
                  exp.badgeColor === 'primary'
                    ? 'bg-gradient-to-r from-[#00d2ff] to-[#47d6ff]'
                    : 'bg-gradient-to-r from-[#edb1ff] to-[#6e208c]'
                }`}
              />

              <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl border ${
                      exp.badgeColor === 'primary'
                        ? 'bg-[#00d2ff]/10 border-[#00d2ff]/30 text-[#00d2ff]'
                        : 'bg-[#edb1ff]/10 border-[#edb1ff]/30 text-[#edb1ff]'
                    }`}
                  >
                    {exp.type === 'support' ? <Server size={22} /> : <Layout size={22} />}
                  </div>
                  <div>
                    <h4 className="font-sora text-xl font-bold text-[#e5e1e4]">
                      {exp.title}
                    </h4>
                    <p className="text-xs font-mono text-[#bbc9cf]">Amarjeet Kumar</p>
                  </div>
                </div>

                <span
                  className={`font-mono text-xs px-3 py-1 rounded-full font-medium ${
                    exp.badgeColor === 'primary'
                      ? 'bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/30'
                      : 'bg-[#edb1ff]/10 text-[#edb1ff] border border-[#edb1ff]/30'
                  }`}
                >
                  {exp.period}
                </span>
              </div>

              <p className="text-[#bbc9cf] font-inter text-sm md:text-base mb-6 leading-relaxed">
                {exp.description}
              </p>

              {/* Highlights List */}
              <ul className="space-y-3 font-inter text-sm text-[#bbc9cf]">
                {exp.highlights.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3">
                    <span
                      className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                        exp.badgeColor === 'primary' ? 'bg-[#00d2ff]' : 'bg-[#edb1ff]'
                      }`}
                    />
                    <span className="text-[#e5e1e4] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
