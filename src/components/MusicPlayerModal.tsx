import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Disc3, Radio } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  freq: number;
}

interface MusicPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (title: string, message: string) => void;
}

export const MusicPlayerModal: React.FC<MusicPlayerModalProps> = ({ isOpen, onClose, onShowToast }) => {
  const tracks: Track[] = [
    { id: '1', title: 'Aurora Beats (Main Theme)', artist: 'Amarjeet Synth', album: 'Neon Dreams', duration: '3:45', freq: 440 },
    { id: '2', title: 'Cyber Pulse Infrastructure', artist: 'Network Echoes', album: 'System Architecture', duration: '2:50', freq: 523.25 },
    { id: '3', title: 'MERN Stack Wave', artist: 'Full-Stack Sound', album: 'Scalable Flow', duration: '4:12', freq: 329.63 },
  ];

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 300);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const toggleSynthTone = (play: boolean, freq: number) => {
    try {
      if (play) {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
          audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }

        if (oscRef.current) {
          oscRef.current.stop();
        }

        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(isMuted ? 0 : 0.1, audioCtxRef.current.currentTime);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      } else {
        if (oscRef.current) {
          oscRef.current.stop();
          oscRef.current = null;
        }
      }
    } catch (e) {
      // Graceful fallback
    }
  };

  const handlePlayPause = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    toggleSynthTone(nextState, currentTrack.freq);
    if (nextState) {
      onShowToast('Audio Stream Active', `Playing track: ${currentTrack.title}`);
    }
  };

  const handleNext = () => {
    const nextIdx = (currentTrackIndex + 1) % tracks.length;
    setCurrentTrackIndex(nextIdx);
    setProgress(0);
    if (isPlaying) {
      toggleSynthTone(true, tracks[nextIdx].freq);
    }
  };

  const handlePrev = () => {
    const prevIdx = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrackIndex(prevIdx);
    setProgress(0);
    if (isPlaying) {
      toggleSynthTone(true, tracks[prevIdx].freq);
    }
  };

  const handleClose = () => {
    toggleSynthTone(false, 0);
    setIsPlaying(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-card w-full max-w-xl rounded-3xl border border-[#00d2ff]/40 shadow-2xl flex flex-col bg-[#131315] text-[#e5e1e4] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex justify-between items-center bg-[#1c1b1d]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#00d2ff]/20 text-[#00d2ff]">
              <Disc3 size={22} className={isPlaying ? 'animate-spin' : ''} />
            </div>
            <div>
              <h3 className="font-sora text-xl font-bold text-[#e5e1e4]">Aurora Beats</h3>
              <p className="font-mono text-xs text-[#00d2ff]">Web Audio API Player & Synthesizer</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2.5 rounded-xl bg-white/5 text-[#bbc9cf] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Player Body */}
        <div className="p-6 sm:p-8 flex flex-col items-center space-y-6">
          {/* Album Art & Equalizer Animation */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-[#00d2ff]/30 shadow-[0_0_40px_rgba(0,210,255,0.2)] relative group flex items-center justify-center bg-gradient-to-tr from-[#00d2ff]/20 to-[#edb1ff]/20">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmCTW6wVBxRWYpl1enz-I_g9Ix9yVDabMVEpjo88SJltsMjIAzzgg3Yy6JYBb-lFFE6x_pYDfnZAFJ_YSLb6MUlkR597hg3dP0O6QyBclmOirTNyZS-Fkv6WRJrcDBM8UVr6mKvX6yLS_-m4O4jGXMItAWalphh_uOnHhgYeAtzI3bCS9VpV-Vg78kg6GLxZU67DjEoJsB0rkQ0hPnLD4I5KTVBvm3jgpuem0dlIQnUjMYqCPuVc7H3Q"
              alt="Music Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />

            {/* Simulated Frequency Waves Overlay */}
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-center gap-1.5 h-16 pointer-events-none">
              {[40, 75, 20, 90, 50, 100, 30, 85, 60, 45].map((h, idx) => (
                <div
                  key={idx}
                  className={`w-2 bg-[#00d2ff] rounded-t transition-all duration-300 ${
                    isPlaying ? 'animate-pulse' : 'opacity-40'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.sin((progress + idx * 10) / 5) * 40 + 50}%` : `${h / 2}%`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Track Info */}
          <div className="text-center space-y-1">
            <h4 className="font-sora text-xl font-bold text-[#e5e1e4]">{currentTrack.title}</h4>
            <p className="font-mono text-xs text-[#edb1ff]">{currentTrack.artist} — {currentTrack.album}</p>
          </div>

          {/* Scrub Bar */}
          <div className="w-full space-y-2">
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer">
              <div
                className="h-full bg-gradient-to-r from-[#00d2ff] to-[#edb1ff] transition-all duration-150 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-[#bbc9cf]">
              <span>0:{progress < 10 ? `0${progress}` : progress}</span>
              <span>{currentTrack.duration}</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-6">
            <button
              onClick={handlePrev}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-[#e5e1e4] transition-all hover:scale-110"
            >
              <SkipBack size={20} />
            </button>

            <button
              onClick={handlePlayPause}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-[#00d2ff] to-[#00677f] text-[#001f28] flex items-center justify-center font-bold shadow-[0_0_25px_rgba(0,210,255,0.4)] neon-glow-primary transition-all hover:scale-105"
            >
              {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
            </button>

            <button
              onClick={handleNext}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-[#e5e1e4] transition-all hover:scale-110"
            >
              <SkipForward size={20} />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 text-[#bbc9cf] hover:text-[#00d2ff] transition-all"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>

          {/* Playlist selection */}
          <div className="w-full space-y-2 pt-2 border-t border-white/10">
            <span className="font-mono text-[11px] text-[#bbc9cf] uppercase tracking-wider block">Playlist</span>
            <div className="space-y-1">
              {tracks.map((t, idx) => (
                <div
                  key={t.id}
                  onClick={() => {
                    setCurrentTrackIndex(idx);
                    setProgress(0);
                    if (isPlaying) toggleSynthTone(true, t.freq);
                  }}
                  className={`p-2.5 rounded-xl font-mono text-xs flex justify-between items-center cursor-pointer transition-colors ${
                    currentTrackIndex === idx
                      ? 'bg-[#00d2ff]/20 text-[#00d2ff] font-bold border border-[#00d2ff]/30'
                      : 'hover:bg-white/5 text-[#bbc9cf]'
                  }`}
                >
                  <span className="truncate">{t.title}</span>
                  <span className="text-[10px] opacity-70">{t.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1c1b1d] flex justify-between items-center text-xs font-mono text-[#bbc9cf]">
          <span>HTML5 Audio API Synth Pipeline</span>
          <button
            onClick={handleClose}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#e5e1e4]"
          >
            Close Player
          </button>
        </div>
      </div>
    </div>
  );
};
