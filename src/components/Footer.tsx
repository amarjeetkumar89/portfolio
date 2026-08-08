import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0e0e10] border-t border-white/10 w-full py-10 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-5 md:px-8 gap-6 max-w-[1280px] mx-auto">
        {/* Brand Name */}
        <div className="flex items-center gap-2">
          <span className="font-sora text-xl text-[#00d2ff] font-bold">
            {PERSONAL_INFO.name}
          </span>
          <span className="text-xs font-mono text-[#bbc9cf]/60">| Full-Stack</span>
        </div>

        {/* Copyright */}
        <p className="font-inter text-sm text-[#bbc9cf] text-center">
          © 2024 {PERSONAL_INFO.name}. Built with Light & Logic.
        </p>

        {/* Social Links & Back To Top */}
        <div className="flex items-center gap-6">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#bbc9cf] hover:text-[#00d2ff] transition-colors font-mono text-sm"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#bbc9cf] hover:text-[#00d2ff] transition-colors font-mono text-sm"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-[#bbc9cf] hover:text-[#00d2ff] transition-colors font-mono text-sm"
          >
            Email
          </a>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#00d2ff] text-[#e5e1e4] hover:text-[#00d2ff] transition-colors"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
