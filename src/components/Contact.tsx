import React, { useState } from 'react';
import { Mail, Link2, Code, Send, CheckCircle2, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface ContactProps {
  onShowToast: (title: string, message: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Incomplete Form', 'Please fill in all fields before sending.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onShowToast(
        'Message Dispatched!',
        `Thank you ${formData.name}. Amarjeet will get back to you shortly.`
      );
    }, 800);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onShowToast('Copied to Clipboard!', `${label} standard copied: ${text}`);
  };

  return (
    <section id="contact" className="py-24 px-5 md:px-6 max-w-[1280px] mx-auto mb-16 relative">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column Info */}
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 text-[#00d2ff] font-mono text-xs uppercase tracking-widest">
            Get In Touch
          </div>

          <h2 className="font-sora text-3xl sm:text-4xl md:text-5xl font-bold text-[#e5e1e4] leading-tight">
            Let's build something <span className="text-[#00d2ff]">extraordinary.</span>
          </h2>

          <p className="font-inter text-base md:text-lg text-[#bbc9cf] leading-relaxed">
            Whether you have a project in mind or just want to chat about system architecture, I'm always open to new connections.
          </p>

          <div className="space-y-4 pt-2">
            {/* Email Card */}
            <div className="glass-card p-4 rounded-xl border border-[#00d2ff]/20 hover:border-[#00d2ff]/50 transition-all flex items-center justify-between group">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 flex-1"
              >
                <div className="w-12 h-12 rounded-full bg-[#00d2ff]/20 flex items-center justify-center text-[#00d2ff] group-hover:scale-110 transition-transform shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs text-[#bbc9cf] font-mono">Email</p>
                  <p className="text-[#e5e1e4] font-bold text-sm sm:text-base group-hover:text-[#00d2ff] transition-colors">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>
              <button
                onClick={() => copyToClipboard(PERSONAL_INFO.email, 'Email')}
                className="p-2 text-[#bbc9cf] hover:text-[#00d2ff] transition-colors"
                title="Copy Email"
              >
                <Copy size={18} />
              </button>
            </div>

            {/* Social Cards */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center gap-4 glass-card p-4 rounded-xl border border-[#edb1ff]/20 hover:border-[#edb1ff]/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-[#edb1ff]/20 flex items-center justify-center text-[#edb1ff] group-hover:scale-110 transition-transform shrink-0">
                  <Link2 size={22} />
                </div>
                <div>
                  <p className="text-xs text-[#bbc9cf] font-mono">LinkedIn</p>
                  <p className="text-[#e5e1e4] font-bold text-sm sm:text-base group-hover:text-[#edb1ff] transition-colors">
                    {PERSONAL_INFO.linkedin}
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center gap-4 glass-card p-4 rounded-xl border border-white/20 hover:border-white/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-[#e5e1e4] group-hover:scale-110 transition-transform shrink-0">
                  <Code size={22} />
                </div>
                <div>
                  <p className="text-xs text-[#bbc9cf] font-mono">GitHub</p>
                  <p className="text-[#e5e1e4] font-bold text-sm sm:text-base group-hover:text-white transition-colors">
                    {PERSONAL_INFO.github}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column Form */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border-t border-l border-white/20 relative">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#00d2ff]/20 text-[#00d2ff] flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="font-sora text-2xl font-bold text-[#e5e1e4]">Message Received!</h3>
              <p className="font-inter text-sm text-[#bbc9cf] max-w-sm mx-auto">
                Thank you for reaching out. I'll review your query and reply to{' '}
                <span className="text-[#00d2ff] font-medium">{formData.email}</span> within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', message: '' });
                }}
                className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-[#e5e1e4] font-mono text-xs rounded-xl transition-colors mt-4"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="font-mono text-xs text-[#bbc9cf] uppercase tracking-wider block">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border-0 border-b border-white/20 focus:ring-0 focus:border-[#00d2ff] transition-colors py-3.5 px-2 text-[#e5e1e4] placeholder:text-white/20 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-[#bbc9cf] uppercase tracking-wider block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border-0 border-b border-white/20 focus:ring-0 focus:border-[#00d2ff] transition-colors py-3.5 px-2 text-[#e5e1e4] placeholder:text-white/20 text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs text-[#bbc9cf] uppercase tracking-wider block">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell me about your project or architecture requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border-0 border-b border-white/20 focus:ring-0 focus:border-[#00d2ff] transition-colors py-3.5 px-2 text-[#e5e1e4] placeholder:text-white/20 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#00d2ff] hover:bg-[#47d6ff] text-[#001f28] font-sora font-bold rounded-xl neon-glow-primary transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 text-base shadow-lg"
              >
                {loading ? (
                  <span className="animate-spin w-5 h-5 border-2 border-[#001f28] border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
