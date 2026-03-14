import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
}

export const Countdown = ({ targetDate }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) return <div className="text-romantic-rose font-serif italic">Kavuşma vakti geldi! ❤️</div>;

  return (
    <div className="flex gap-4 justify-center items-center">
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-romantic-rose">{timeLeft.days}</span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Gün</span>
      </div>
      <div className="text-romantic-pink text-xl">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-romantic-rose">{timeLeft.hours}</span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Saat</span>
      </div>
      <div className="text-romantic-pink text-xl">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-romantic-rose">{timeLeft.minutes}</span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Dakika</span>
      </div>
      <div className="text-romantic-pink text-xl">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-romantic-rose">{timeLeft.seconds}</span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400">Saniye</span>
      </div>
    </div>
  );
};
