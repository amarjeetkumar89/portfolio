import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutExperience } from './components/AboutExperience';
import { FeaturedWork } from './components/FeaturedWork';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AuroraBackground } from './components/AuroraBackground';
import { ResumeModal } from './components/ResumeModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { NotesDemoModal } from './components/NotesDemoModal';
import { MusicPlayerModal } from './components/MusicPlayerModal';
import { Toast } from './components/Toast';
import { Project, ModalType, ToastMessage } from './types';

export default function App() {
  const [modalType, setModalType] = useState<ModalType>('none');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const showToast = (title: string, message: string) => {
    setToast({
      id: Date.now().toString(),
      type: 'success',
      title,
      message,
    });
  };

  const handleOpenProjectModal = (project: Project, actionType: string) => {
    setSelectedProject(project);
    if (actionType === 'case-study') {
      setModalType('case-study');
    } else if (actionType === 'live-demo') {
      setModalType('notes-demo');
    } else if (actionType === 'music-player') {
      setModalType('music-player');
    }
  };

  // Active section observer
  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#131315] text-[#e5e1e4] selection:bg-[#00d2ff] selection:text-[#001f28] relative overflow-x-hidden">
      {/* Dynamic Aurora Parallax Background */}
      <AuroraBackground />

      {/* Fixed Navigation Header */}
      <Navbar
        onOpenResume={() => setModalType('resume')}
        activeSection={activeSection}
      />

      {/* Main Page Layout */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setModalType('resume')} />
        <AboutExperience />
        <FeaturedWork onSelectProject={handleOpenProjectModal} />
        <TechnicalArsenal />
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <ResumeModal
        isOpen={modalType === 'resume'}
        onClose={() => setModalType('none')}
        onShowToast={showToast}
      />

      <CaseStudyModal
        project={selectedProject}
        isOpen={modalType === 'case-study'}
        onClose={() => setModalType('none')}
      />

      <NotesDemoModal
        isOpen={modalType === 'notes-demo'}
        onClose={() => setModalType('none')}
        onShowToast={showToast}
      />

      <MusicPlayerModal
        isOpen={modalType === 'music-player'}
        onClose={() => setModalType('none')}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
