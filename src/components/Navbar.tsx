import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Code2 } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#131315]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,210,255,0.08)]'
          : 'bg-[#131315]/20 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 h-20 flex justify-between items-center">
        {/* Logo / Brand Name */}
        <a
          href="#"
          className="group flex items-center gap-2 font-sora text-xl md:text-2xl font-bold text-[#e5e1e4] hover:text-[#00d2ff] transition-colors"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00d2ff]/20 to-[#edb1ff]/20 border border-[#00d2ff]/40 flex items-center justify-center text-[#00d2ff] group-hover:scale-110 transition-transform">
            <Code2 size={18} />
          </span>
          <span>Amarjeet Kumar</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                className={`font-inter text-sm md:text-base transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#00d2ff] font-medium'
                    : 'text-[#bbc9cf]/80 hover:text-[#e5e1e4]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00d2ff] rounded-full animate-pulse" />
                )}
              </a>
            );
          })}

          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="px-6 py-2.5 bg-[#00d2ff] hover:bg-[#47d6ff] text-[#001f28] font-sora font-bold text-sm rounded-xl neon-glow-primary transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(0,210,255,0.3)]"
          >
            <FileText size={16} />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#e5e1e4] hover:text-[#00d2ff] focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-5 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block font-sora text-lg text-[#e5e1e4] hover:text-[#00d2ff] transition-colors py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="w-full py-3 bg-[#00d2ff] text-[#001f28] font-sora font-bold rounded-xl neon-glow-primary flex items-center justify-center gap-2 mt-4"
          >
            <FileText size={18} />
            <span>View Resume</span>
          </button>
        </div>
      )}
    </nav>
  );
};
