import React, { useState } from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, Layers, Zap, Server, Shield, Database, CheckCircle2 } from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'api'>('overview');

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[#00d2ff]/30 shadow-2xl flex flex-col bg-[#131315] text-[#e5e1e4] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1c1b1d]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#00d2ff]/20 text-[#00d2ff]">
              <Layers size={22} />
            </div>
            <div>
              <h3 className="font-sora text-xl font-bold text-[#e5e1e4]">{project.title} — Case Study</h3>
              <p className="font-mono text-xs text-[#00d2ff]">{project.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/5 text-[#bbc9cf] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sub-nav Tabs */}
        <div className="flex border-b border-white/10 bg-[#171618] px-6 text-xs font-mono">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'overview'
                ? 'border-[#00d2ff] text-[#00d2ff]'
                : 'border-transparent text-[#bbc9cf] hover:text-white'
            }`}
          >
            Overview & Problem
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'architecture'
                ? 'border-[#00d2ff] text-[#00d2ff]'
                : 'border-transparent text-[#bbc9cf] hover:text-white'
            }`}
          >
            System Architecture
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`py-3 px-4 border-b-2 font-medium transition-colors ${
              activeTab === 'api'
                ? 'border-[#00d2ff] text-[#00d2ff]'
                : 'border-transparent text-[#bbc9cf] hover:text-white'
            }`}
          >
            API & Database
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 font-inter">
          {/* Banner Image */}
          <div className="rounded-2xl overflow-hidden border border-white/10 max-h-64 relative">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131315] via-transparent to-transparent" />
          </div>

          {/* Metrics Header */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
            {project.metrics?.map((m, idx) => (
              <div key={idx} className="text-center">
                <div className="text-xl sm:text-2xl font-sora font-bold text-[#00d2ff]">{m.value}</div>
                <div className="text-xs font-mono text-[#bbc9cf] mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-sora text-lg font-bold text-[#e5e1e4] mb-2">Executive Summary</h4>
                <p className="text-sm text-[#bbc9cf] leading-relaxed">{project.fullDescription}</p>
              </div>

              <div>
                <h4 className="font-sora text-lg font-bold text-[#e5e1e4] mb-3">Key Features & Engineering Highlights</h4>
                <ul className="space-y-2 text-sm text-[#e5e1e4]">
                  {project.features?.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-[#00d2ff] mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <h4 className="font-sora text-lg font-bold text-[#e5e1e4]">Full-Stack System Topology</h4>
              <p className="text-sm text-[#bbc9cf]">
                Designed with a decoupled MERN stack pattern. The React single-page frontend communicates with an Express API gateway for standard CRUD and establishes a persistent WebSocket channel for job dispatch signaling.
              </p>

              <div className="p-6 rounded-2xl bg-[#1c1b1d] border border-white/10 font-mono text-xs space-y-4">
                <div className="flex items-center justify-between text-[#00d2ff] pb-2 border-b border-white/10">
                  <span>[Client Layer] React + Tailwind SPA</span>
                  <span>↔ Axios & Socket.io Client</span>
                </div>
                <div className="flex items-center justify-between text-[#edb1ff] pb-2 border-b border-white/10">
                  <span>[API Gateway] Express Server + JWT Auth</span>
                  <span>↔ Port 3000 Ingress</span>
                </div>
                <div className="flex items-center justify-between text-white">
                  <span>[Data Store] MongoDB Atlas Cluster</span>
                  <span>↔ Indexed Collections</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <h4 className="font-sora text-lg font-bold text-[#e5e1e4]">API Endpoint Specification</h4>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                  <span className="text-[#00d2ff]">POST /api/v1/auth/register</span>
                  <span className="text-[#bbc9cf]">User & Provider Onboarding</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                  <span className="text-[#edb1ff]">GET /api/v1/jobs/nearby</span>
                  <span className="text-[#bbc9cf]">GeoJSON Spatial Search</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                  <span className="text-[#00d2ff]">POST /api/v1/jobs/:id/dispatch</span>
                  <span className="text-[#bbc9cf]">WebSocket Trigger & Notification</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1c1b1d] flex justify-between items-center">
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-[#e5e1e4] flex items-center gap-2"
              >
                <Github size={14} />
                <span>Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#00d2ff]/20 text-[#00d2ff] hover:bg-[#00d2ff]/30 text-xs font-mono flex items-center gap-2"
              >
                <ExternalLink size={14} />
                <span>Live App</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-[#e5e1e4]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
