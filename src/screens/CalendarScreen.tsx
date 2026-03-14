import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Heart, MailOpen, ChevronLeft, Settings } from 'lucide-react';
import { UserData, Memory } from '../types';

interface CalendarScreenProps {
  userData: UserData;
  memories: Memory[];
  onSelectDay: (day: number) => void;
  onBack: () => void;
  onOpenSettings: () => void;
  key?: string;
}

export const CalendarScreen = ({ userData, memories, onSelectDay, onBack, onOpenSettings }: CalendarScreenProps) => {
  const joinDate = new Date(userData.joinDate);
  joinDate.setHours(0, 0, 0, 0);
  
  const startDate = new Date(userData.startDate);
  startDate.setHours(0, 0, 0, 0);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Day count usually starts from joinDate or startDate? 
  // User said "askerlik başlangıç tarihim, gidiş tarihim ve geliş tarihim"
  // Let's use startDate for "Day X" as it's the "departure"
  const diffTime = today.getTime() - startDate.getTime();
  const currentDay = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  const endDate = new Date(userData.endDate);
  endDate.setHours(0, 0, 0, 0);
  
  const remainingTime = endDate.getTime() - today.getTime();
  const remainingDays = Math.max(0, Math.ceil(remainingTime / (1000 * 60 * 60 * 24)));

  // Total duration for progress bar: joinDate to endDate
  const totalJourneyTime = endDate.getTime() - joinDate.getTime();
  const elapsedJourneyTime = today.getTime() - joinDate.getTime();
  const progressPercentage = Math.min(100, Math.max(0, (elapsedJourneyTime / totalJourneyTime) * 100));

  // Calendar days: startDate to endDate
  const totalDuration = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
  const days = Array.from({ length: totalDuration }, (_, i) => i + 1);

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    }
  };

  return (
    <div className="bg-romantic-cream p-4 pb-20">
      <header className="flex items-center justify-between mb-8 pt-4 px-2">
        <div className="flex items-center gap-1">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-romantic-rose transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={onOpenSettings}
            className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-romantic-rose transition-colors"
          >
            <Settings size={22} />
          </button>
        </div>
        <h2 className="text-2xl font-serif text-slate-800">Aşk Takvimi</h2>
        <div className="w-20" /> {/* Spacer to keep title centered */}
      </header>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-romantic-pink flex flex-col items-center text-center"
      >
        <div className="text-romantic-rose font-serif text-5xl mb-2 font-bold">
          {remainingDays}
        </div>
        <div className="text-slate-500 text-sm font-bold uppercase tracking-widest">
          Kavuşmaya Kalan Gün
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full mt-4 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            className="h-full bg-romantic-rose"
          />
        </div>

        {userData.soldierPhoto && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 relative"
          >
            <div className="w-20 h-20 rounded-full border-4 border-romantic-pink overflow-hidden shadow-md">
              <img src={userData.soldierPhoto} alt={userData.soldierName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm border border-romantic-pink">
              <Heart size={12} className="text-romantic-rose" fill="#fb7185" />
            </div>
          </motion.div>
        )}
      </motion.div>

      <div className="grid grid-cols-4 gap-4">
        {days.map((day) => {
          const isPast = day < currentDay;
          const isToday = day === currentDay;
          const isFuture = day > currentDay;
          const hasMemory = memories.some(m => m.day === day);

          return (
            <motion.button
              key={day}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
              whileHover={!isFuture ? { scale: 1.05 } : {}}
              whileTap={!isFuture ? { scale: 0.95 } : {}}
              onClick={() => !isFuture && onSelectDay(day)}
              className={`
                aspect-square rounded-2xl flex flex-col items-center justify-center relative shadow-sm transition-all
                ${isToday ? 'bg-romantic-rose text-white shadow-rose-200 shadow-lg' : 
                  isPast ? 'bg-white text-romantic-rose border border-romantic-pink' : 
                  'bg-slate-100 text-slate-400 opacity-60'}
                ${isToday && !hasMemory ? 'ring-4 ring-romantic-rose/30 animate-pulse' : ''}
              `}
            >
              <span className="text-xs font-bold mb-1">{day}</span>
              {isFuture ? (
                <Lock size={16} />
              ) : isToday ? (
                <MailOpen size={18} />
              ) : (
                <Heart size={18} fill={hasMemory ? "#fb7185" : "none"} />
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-full shadow-2xl border border-romantic-pink flex items-center gap-3">
        {userData.soldierPhoto ? (
          <div className="w-8 h-8 rounded-full border-2 border-romantic-pink overflow-hidden">
            <img src={userData.soldierPhoto} alt="Soldier" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        ) : (
          <Heart className="text-romantic-rose" size={20} fill="#fb7185" />
        )}
        <span className="font-medium text-slate-700">
          {userData.soldierName} için {currentDay}. gün
        </span>
      </div>
    </div>
  );
};
