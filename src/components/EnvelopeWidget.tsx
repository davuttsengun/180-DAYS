import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnvelopeProps {
  isOpen: boolean;
  onClick: () => void;
}

export const EnvelopeWidget = ({ isOpen, onClick }: EnvelopeProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload sound
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    audioRef.current.volume = 0.5;
  }, []);

  const handleClick = () => {
    if (!isOpen) {
      // Play sound
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }

      // Trigger heart confetti
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#fb7185', '#fce7f3', '#f472b6'],
          shapes: ['circle']
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#fb7185', '#fce7f3', '#f472b6'],
          shapes: ['circle']
        });
      }, 250);
    }
    onClick();
  };

  return (
    <div 
      className="relative cursor-pointer group perspective-1000" 
      onClick={handleClick}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        animate={isOpen ? { 
          scale: 1.1, 
          y: 100, 
          opacity: 0,
          rotateX: 10
        } : { 
          scale: 1, 
          y: 0, 
          opacity: 1,
          rotateX: 0
        }}
        transition={{ 
          duration: 1.2, 
          ease: [0.4, 0, 0.2, 1], 
          delay: 0.8 
        }}
        className="relative z-10 preserve-3d"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="w-80 h-56 bg-[#fdf2f2] rounded-lg shadow-2xl relative">
          {/* Envelope Back Layer */}
          <div className="absolute inset-0 bg-[#fce7f3] rounded-lg shadow-inner" />

          {/* Letter sliding out */}
          <motion.div
            initial={{ y: 0, opacity: 0, scale: 0.9 }}
            animate={isOpen ? { 
              y: -140, 
              opacity: 1, 
              scale: 1,
              rotate: -2
            } : { 
              y: 0, 
              opacity: 0, 
              scale: 0.9 
            }}
            transition={{ 
              duration: 0.8, 
              delay: 0.4, 
              ease: "easeOut" 
            }}
            className="absolute top-4 left-6 right-6 h-48 bg-white shadow-xl rounded-sm border border-romantic-pink/20 p-6 flex flex-col items-center justify-center z-10"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Heart className="text-romantic-rose mb-3" fill="#fb7185" size={32} />
            </motion.div>
            <p className="text-romantic-rose font-serif italic text-lg text-center leading-tight">
              Seni Çok Özledim...<br/>
              <span className="text-sm opacity-70">Kavuşmamıza az kaldı</span>
            </p>
            <div className="mt-4 w-12 h-0.5 bg-romantic-pink/30 rounded-full" />
          </motion.div>

          {/* Envelope Body (Sides and Bottom) */}
          {/* Left Triangle */}
          <div 
            className="absolute inset-0 bg-[#fff5f5] z-20 rounded-lg" 
            style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }} 
          />
          {/* Right Triangle */}
          <div 
            className="absolute inset-0 bg-[#fff5f5] z-20 rounded-lg" 
            style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }} 
          />
          {/* Bottom Triangle */}
          <div 
            className="absolute inset-0 bg-[#fdf2f2] z-30 rounded-lg shadow-[0_-10px_20px_rgba(0,0,0,0.05)]" 
            style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 45%)' }} 
          />

          {/* Envelope Flap (Top Triangle) */}
          <motion.div
            initial={false}
            animate={isOpen ? { 
              rotateX: 160, 
              zIndex: 5,
              backgroundColor: '#fce7f3'
            } : { 
              rotateX: 0, 
              zIndex: 40,
              backgroundColor: '#fb7185'
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full origin-top rounded-t-lg shadow-lg"
            style={{ 
              clipPath: 'polygon(0 0, 100% 0, 50% 50%)', 
              backfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d'
            }}
          />
          
          {/* Seal (Heart) */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div 
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, opacity: 0, rotate: 45 }}
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
              >
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="bg-white p-2 rounded-full shadow-lg border border-romantic-pink"
                  >
                    <Heart fill="#fb7185" className="text-romantic-rose" size={24} />
                  </motion.div>
                  <div className="absolute -inset-2 bg-romantic-rose/20 blur-md rounded-full -z-10 animate-pulse" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Background Glow */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute -inset-12 bg-romantic-rose/5 blur-3xl rounded-full -z-10" 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
