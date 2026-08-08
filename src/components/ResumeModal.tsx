import React from 'react';
import { X, Download, Copy, Briefcase, GraduationCap, Server, Code, Check } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, SKILLS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message: string) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onShowToast }) => {
  if (!isOpen) return null;

  const handleCopyResume = () => {
    const text = `
AMARJEET KUMAR - Full-Stack Developer
Email: ${PERSONAL_INFO.email} | GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY:
${PERSONAL_INFO.subtitle}

EXPERIENCE:
- IT Support Specialist (6 Months): System Architecture, Network Troubleshooting, Infrastructure Management.
- Full-Stack Developer (Active): MERN Stack (MongoDB, Express, React, Node.js), REST APIs, Modern UI with Tailwind CSS.

SKILLS:
Frontend: HTML5, CSS3, JavaScript, React, Tailwind CSS, TypeScript
Backend: Node.js, Express, RESTful APIs, JWT Authentication, WebSockets
Infrastructure: MongoDB, SQL, Git/GitHub, IT Support, Network Security
    `.trim();

    navigator.clipboard.writeText(text);
    onShowToast('Resume Copied!', 'Raw resume text copied to clipboard.');
  };

  const handlePrint = () => {
    onShowToast('Preparing Resume', 'Generating PDF / Print preview format...');
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card w-full max-w-4xl max-h-[90vh] rounded-3xl border border-white/20 shadow-2xl flex flex-col bg-[#131315] text-[#e5e1e4] overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1c1b1d]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#00d2ff]/20 text-[#00d2ff]">
              <Briefcase size={22} />
            </div>
            <div>
              <h3 className="font-sora text-xl font-bold text-[#e5e1e4]">Curriculum Vitae</h3>
              <p className="font-mono text-xs text-[#bbc9cf]">Amarjeet Kumar — Professional Profile</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyResume}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#00d2ff] text-[#bbc9cf] hover:text-[#00d2ff] transition-colors"
              title="Copy Resume Text"
            >
              <Copy size={18} />
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-[#00d2ff] text-[#001f28] font-sora font-bold text-xs rounded-xl hover:bg-[#47d6ff] transition-colors flex items-center gap-2"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Save / Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/5 text-[#bbc9cf] hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable Resume Document */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-inter">
          {/* Header Block */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="font-sora text-3xl font-bold text-[#00d2ff]">Amarjeet Kumar</h1>
              <p className="font-mono text-sm text-[#edb1ff] mt-1">Full-Stack Developer & IT Support Specialist</p>
            </div>
            <div className="font-mono text-xs space-y-1 text-[#bbc9cf]">
              <p>Email: {PERSONAL_INFO.email}</p>
              <p>GitHub: github.com/{PERSONAL_INFO.github}</p>
              <p>LinkedIn: linkedin.com/in/{PERSONAL_INFO.linkedin}</p>
            </div>
          </div>

          {/* Profile Overview */}
          <div className="space-y-3">
            <h4 className="font-sora text-base font-bold text-[#e5e1e4] uppercase tracking-wider text-[#00d2ff] flex items-center gap-2">
              <Code size={18} /> Professional Summary
            </h4>
            <p className="text-sm text-[#bbc9cf] leading-relaxed">
              {PERSONAL_INFO.subtitle} {PERSONAL_INFO.aboutText}
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-4">
            <h4 className="font-sora text-base font-bold text-[#e5e1e4] uppercase tracking-wider text-[#00d2ff] flex items-center gap-2">
              <Server size={18} /> Experience & Technical Background
            </h4>

            <div className="space-y-4">
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex justify-between items-center">
                    <h5 className="font-sora text-base font-bold text-[#e5e1e4]">{exp.title}</h5>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#00d2ff]/20 text-[#00d2ff]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#bbc9cf]">{exp.description}</p>
                  <ul className="text-xs text-[#e5e1e4] space-y-1 pt-1">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-center gap-2">
                        <Check size={12} className="text-[#00d2ff]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="space-y-4">
            <h4 className="font-sora text-base font-bold text-[#e5e1e4] uppercase tracking-wider text-[#00d2ff]">
              Technical Skills Summary
            </h4>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="font-mono text-xs font-bold text-[#00d2ff] block mb-2">Frontend</span>
                <p className="text-xs text-[#bbc9cf]">HTML5, CSS3, JavaScript, React, Tailwind CSS, TypeScript</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="font-mono text-xs font-bold text-[#edb1ff] block mb-2">Backend</span>
                <p className="text-xs text-[#bbc9cf]">Node.js, Express, RESTful APIs, JWT Auth, WebSockets</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="font-mono text-xs font-bold text-white block mb-2">Infrastructure & DB</span>
                <p className="text-xs text-[#bbc9cf]">MongoDB, SQL, Git/GitHub, IT Support, Network Security</p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3 pt-2">
            <h4 className="font-sora text-base font-bold text-[#e5e1e4] uppercase tracking-wider text-[#00d2ff] flex items-center gap-2">
              <GraduationCap size={18} /> Education & Certifications
            </h4>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="font-sora font-bold text-sm text-[#e5e1e4]">Bachelor of Technology / Information Technology</p>
              <p className="text-xs font-mono text-[#bbc9cf]">Full-Stack Development & IT Systems Specialization</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1c1b1d] flex justify-between items-center text-xs font-mono text-[#bbc9cf]">
          <span>© Amarjeet Kumar Portfolio</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#e5e1e4]"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
};
