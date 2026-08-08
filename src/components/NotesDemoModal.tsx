import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, Eye, Share2, Check, FileText } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  updatedAt: string;
}

interface NotesDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message: string) => void;
}

export const NotesDemoModal: React.FC<NotesDemoModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'MERN Architecture Blueprint',
      content: '## Full-Stack Architecture Guidelines\n- Express REST endpoints with modular controllers\n- MongoDB schema validation & indexing\n- React custom hooks for state management\n- Tailwind CSS design system tokens',
      category: 'Architecture',
      updatedAt: '2 mins ago'
    },
    {
      id: '2',
      title: 'IT Support Checklist',
      content: '### Daily System Audit\n1. Verify active subnet gateway routing\n2. Inspect database connection pools\n3. Check SSL certificate renewal dates\n4. Monitor memory utilization under peak loads',
      category: 'IT Support',
      updatedAt: '1 hour ago'
    }
  ]);

  const [activeNoteId, setActiveNoteId] = useState<string>('1');
  const [isPreview, setIsPreview] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  if (!isOpen) return null;

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  const handleUpdateContent = (content: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNoteId ? { ...n, content, updatedAt: 'Just now' } : n
      )
    );
  };

  const handleUpdateTitle = (title: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNoteId ? { ...n, title, updatedAt: 'Just now' } : n
      )
    );
  };

  const handleAddNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: newTitle || 'Untitled Collaborative Note',
      content: '# New Shared Note\n\nType your markdown content here. Collaborators will see real-time changes instantly.',
      category: 'General',
      updatedAt: 'Just now'
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setNewTitle('');
    onShowToast('Note Created!', 'New document created in real-time workspace.');
  };

  const handleDeleteNote = (id: string) => {
    if (notes.length <= 1) {
      onShowToast('Notice', 'You must maintain at least one note in the playground.');
      return;
    }
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    setActiveNoteId(filtered[0].id);
    onShowToast('Note Removed', 'Document deleted successfully.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card w-full max-w-5xl h-[85vh] rounded-3xl border border-[#edb1ff]/30 shadow-2xl flex flex-col bg-[#131315] text-[#e5e1e4] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex justify-between items-center bg-[#1c1b1d]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#edb1ff]/20 text-[#edb1ff]">
              <FileText size={22} />
            </div>
            <div>
              <h3 className="font-sora text-xl font-bold text-[#e5e1e4]">Notes Sharing App — Interactive Playground</h3>
              <p className="font-mono text-xs text-[#edb1ff]">Real-Time Collaborative Document Workspace</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-white/5 text-[#bbc9cf] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Main Split Layout */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Sidebar Note List */}
          <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 bg-[#171618] p-4 flex flex-col gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="New note title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-[#e5e1e4] focus:outline-none focus:border-[#edb1ff]"
              />
              <button
                onClick={handleAddNote}
                className="p-2 rounded-xl bg-[#edb1ff] text-[#320046] hover:bg-[#f9d8ff] font-bold transition-colors"
                title="Create Note"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2">
              {notes.map((note) => (
                <div
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  className={`p-3 rounded-xl cursor-pointer transition-all border ${
                    activeNoteId === note.id
                      ? 'bg-[#edb1ff]/15 border-[#edb1ff]/50 text-[#e5e1e4]'
                      : 'bg-white/5 border-transparent hover:bg-white/10 text-[#bbc9cf]'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h5 className="font-sora text-sm font-bold truncate pr-2">{note.title}</h5>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteNote(note.id);
                      }}
                      className="text-[#bbc9cf] hover:text-red-400 p-1"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-2 text-[10px] font-mono text-[#bbc9cf]">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">{note.category}</span>
                    <span>{note.updatedAt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Note Editor Canvas */}
          <div className="flex-1 flex flex-col bg-[#131315] p-4 sm:p-6 overflow-hidden">
            <div className="flex justify-between items-center gap-4 mb-4 pb-3 border-b border-white/10">
              <input
                type="text"
                value={activeNote?.title || ''}
                onChange={(e) => handleUpdateTitle(e.target.value)}
                className="font-sora text-xl font-bold bg-transparent text-[#e5e1e4] focus:outline-none focus:border-b border-[#edb1ff] w-full"
              />

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsPreview(!isPreview)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                    isPreview
                      ? 'bg-[#edb1ff] text-[#320046] border-[#edb1ff] font-bold'
                      : 'bg-white/5 border-white/10 text-[#bbc9cf] hover:text-white'
                  }`}
                >
                  <Eye size={14} />
                  <span>{isPreview ? 'Edit Mode' : 'Preview'}</span>
                </button>

                <button
                  onClick={() => onShowToast('Link Copied!', 'Shareable workspace URL generated.')}
                  className="p-1.5 rounded-xl bg-white/5 border border-white/10 text-[#bbc9cf] hover:text-white"
                  title="Share Note"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
              {isPreview ? (
                <div className="prose prose-invert max-w-none text-sm text-[#e5e1e4] font-inter whitespace-pre-wrap p-4 rounded-xl bg-white/5 border border-white/10">
                  {activeNote?.content}
                </div>
              ) : (
                <textarea
                  value={activeNote?.content || ''}
                  onChange={(e) => handleUpdateContent(e.target.value)}
                  placeholder="Write your markdown document here..."
                  className="w-full h-full bg-transparent font-mono text-xs sm:text-sm text-[#e5e1e4] focus:outline-none resize-none leading-relaxed p-2"
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1c1b1d] flex justify-between items-center text-xs font-mono text-[#bbc9cf]">
          <span>Synced with MERN MongoDB Cluster Simulation</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#e5e1e4]"
          >
            Close Demo
          </button>
        </div>
      </div>
    </div>
  );
};
