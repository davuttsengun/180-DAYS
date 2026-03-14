import React, { useState, useEffect, useCallback } from 'react';
import { UserData, Memory, AppScreen } from './types';
import { NotificationService } from './services/NotificationService';
import { IntroScreen } from './screens/IntroScreen';
import { EnvelopeWidget } from './components/EnvelopeWidget';
import { HeartAnimation } from './components/HeartAnimation';
import { CalendarScreen } from './screens/CalendarScreen';
import { NoteScreen } from './screens/NoteScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { Countdown } from './components/Countdown';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('intro');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Sound effects
  const playSound = useCallback((type: 'open' | 'click') => {
    if (isMuted) return;
    const sounds = {
      open: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3', // Magic sparkle
      click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3' // Soft pop
    };
    const audio = new Audio(sounds[type]);
    audio.volume = 0.4;
    audio.play().catch(() => {}); // Ignore autoplay blocks
  }, [isMuted]);

  // Load data on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('love_user_data');
    const savedMemories = localStorage.getItem('love_memories');
    
    if (savedUser) {
      setUserData(JSON.parse(savedUser));
      setScreen('envelope');
    }
    if (savedMemories) {
      setMemories(JSON.parse(savedMemories));
    }
  }, []);

  // Notification Check
  useEffect(() => {
    if (!userData) return;

    const checkNotifications = async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const startDate = new Date(userData.startDate);
      startDate.setHours(0, 0, 0, 0);
      
      const diffTime = today.getTime() - startDate.getTime();
      const currentDay = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

      // Only notify if it's Day 1 or later
      if (currentDay >= 1) {
        const hasMemory = memories.some(m => m.day === currentDay);
        const alreadyNotified = userData.lastNotificationDay === currentDay;

        if (!hasMemory && !alreadyNotified) {
          await NotificationService.sendNotification(`Bugün ${currentDay}. Gün!`, {
            body: `${userData.soldierName} için bugünkü notunu yazmayı unutma. ❤️`,
            tag: 'daily-reminder'
          });
          
          const updatedUser = { ...userData, lastNotificationDay: currentDay };
          setUserData(updatedUser);
          localStorage.setItem('love_user_data', JSON.stringify(updatedUser));
        }
      }
    };

    // Delay check slightly to ensure UI is ready
    const timer = setTimeout(checkNotifications, 2000);
    return () => clearTimeout(timer);
  }, [userData, memories]);

  const handleIntroComplete = async (data: UserData) => {
    setUserData(data);
    localStorage.setItem('love_user_data', JSON.stringify(data));
    setScreen('envelope');
    playSound('click');
    
    // Request notification permission
    await NotificationService.requestPermission();
  };

  const handleUpdateUserData = (data: UserData) => {
    setUserData(data);
    localStorage.setItem('love_user_data', JSON.stringify(data));
    playSound('click');
  };

  const handleReset = () => {
    localStorage.clear();
    setUserData(null);
    setMemories([]);
    setScreen('intro');
    setEnvelopeOpen(false);
    setShowHearts(false);
    playSound('click');
  };

  const handleEnvelopeClick = () => {
    if (envelopeOpen) return;
    
    setEnvelopeOpen(true);
    playSound('open');
    
    // Trigger hearts shortly after opening
    setTimeout(() => {
      setShowHearts(true);
    }, 300);

    // Trigger confetti
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fb7185', '#fce7f3', '#ffffff', '#ff0000']
      });
    }, 600);

    // Transition to calendar
    setTimeout(() => {
      setScreen('calendar');
    }, 2000);
  };

  const handleSaveMemory = (memory: Memory) => {
    const newMemories = [...memories.filter(m => m.day !== memory.day), memory];
    setMemories(newMemories);
    localStorage.setItem('love_memories', JSON.stringify(newMemories));
    playSound('click');
  };

  const isLocked = () => {
    if (!userData) return true;
    const returnDate = new Date(userData.endDate);
    return new Date() < returnDate;
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative bg-romantic-cream overflow-y-auto no-scrollbar">
      <HeartAnimation trigger={showHearts} />

      <AnimatePresence mode="wait">
        {screen === 'intro' && (
          <IntroScreen key="intro" onComplete={handleIntroComplete} />
        )}

        {screen === 'envelope' && userData && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-12"
            >
              <p className="text-slate-400 text-sm uppercase tracking-[0.2em] mb-4">Kavuşmaya Kalan Süre</p>
              <Countdown targetDate={userData.endDate} />
            </motion.div>
            
            <EnvelopeWidget isOpen={envelopeOpen} onClick={handleEnvelopeClick} />
            
            <motion.p 
              animate={envelopeOpen ? { opacity: 0 } : { opacity: 1 }}
              className="mt-8 text-slate-500 italic"
            >
              Mektubunu açmak için dokun...
            </motion.p>
          </motion.div>
        )}

        {screen === 'calendar' && userData && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <CalendarScreen
              userData={userData}
              memories={memories}
              onSelectDay={(day) => {
                setSelectedDay(day);
                setScreen('note');
                playSound('click');
              }}
              onBack={() => {
                setEnvelopeOpen(false);
                setShowHearts(false);
                setScreen('envelope');
              }}
              onOpenSettings={() => {
                setScreen('settings');
                playSound('click');
              }}
            />
          </motion.div>
        )}

        {screen === 'settings' && userData && (
          <SettingsScreen
            key="settings"
            userData={userData}
            onUpdate={handleUpdateUserData}
            onReset={handleReset}
            onBack={() => {
              setScreen('calendar');
              playSound('click');
            }}
          />
        )}

        {screen === 'note' && selectedDay && (
          <NoteScreen
            key="note"
            day={selectedDay}
            memory={memories.find(m => m.day === selectedDay)}
            onSaveMemory={handleSaveMemory}
            onBack={() => {
              setScreen('calendar');
              playSound('click');
            }}
            isLocked={isLocked()}
          />
        )}
      </AnimatePresence>

      {/* Sound Controls */}
      <div className="fixed top-4 right-4 z-40 flex gap-2">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-romantic-rose border border-romantic-pink"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-romantic-rose border border-romantic-pink"
        >
          <Heart size={16} fill="#fb7185" />
        </motion.div>
      </div>
    </div>
  );
}
