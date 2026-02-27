import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Start muted for autoplay policy
  const audioRef = useRef<HTMLAudioElement>(null);

  // [URL_MUSICA_FAVORITA] - Placeholder for favorite music
  // Using a royalty-free gentle piano track as default
  const musicUrl = "/Los Versos Para Mi Madre, Julio Jaramillo - Audio.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      // Try to autoplay muted
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay blocked
        setIsPlaying(false);
      });
    }
  }, []);

  useEffect(() => {
    const unmuteOnFirstInteraction = () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = false;
      setIsMuted(false);
      if (audio.paused) {
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      window.removeEventListener('click', unmuteOnFirstInteraction);
      window.removeEventListener('touchstart', unmuteOnFirstInteraction);
    };
    window.addEventListener('click', unmuteOnFirstInteraction, { once: true } as any);
    window.addEventListener('touchstart', unmuteOnFirstInteraction, { once: true } as any);
    return () => {
      window.removeEventListener('click', unmuteOnFirstInteraction);
      window.removeEventListener('touchstart', unmuteOnFirstInteraction);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
        // If we start playing manually, unmute
        if (isMuted) {
          audioRef.current.muted = false;
          setIsMuted(false);
        }
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
      <audio ref={audioRef} src={musicUrl} loop muted={isMuted} autoPlay preload="auto" playsInline />
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className={`relative flex items-center gap-2 px-3 py-3 md:px-4 md:py-3 rounded-full shadow-lg transition-all duration-300 ${
          isPlaying ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-pink-500/30' : 'bg-white text-gray-600'
        }`}
      >
        <div className={`relative ${isPlaying ? 'animate-spin-slow' : ''}`}>
          <Music size={20} />
        </div>
        <span className="font-sans text-sm font-medium hidden md:inline">
          {isPlaying ? 'Reproduciendo' : 'Música'}
        </span>
        
        {isPlaying && (
          <div 
            onClick={toggleMute}
            className="ml-2 p-1 rounded-full hover:bg-white/20 transition-colors"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </div>
        )}
      </motion.button>
    </div>
  );
}
