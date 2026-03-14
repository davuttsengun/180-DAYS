import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Lottie from 'lottie-react';

export const HeartAnimation = ({ trigger }: { trigger: boolean }) => {
  const [active, setActive] = useState(false);
  const [burstData, setBurstData] = useState<any>(null);
  const [heartData, setHeartData] = useState<any>(null);

  useEffect(() => {
    // Fetch Lottie data
    fetch("https://assets10.lottiefiles.com/packages/lf20_9n6mS9.json")
      .then(res => res.json())
      .then(data => setBurstData(data));
    
    fetch("https://assets5.lottiefiles.com/packages/lf20_7W9Z8S.json")
      .then(res => res.json())
      .then(data => setHeartData(data));
  }, []);

  useEffect(() => {
    if (trigger) {
      setActive(true);
      const timer = setTimeout(() => setActive(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      {/* Central Burst */}
      {burstData && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1.2], opacity: [0, 1, 0] }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full flex items-center justify-center"
        >
          <div className="w-96 h-96">
            <Lottie 
              animationData={burstData} 
              loop={false}
            />
          </div>
        </motion.div>
      )}

      {/* Scattered Hearts flying outwards */}
      {heartData && Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 200 + Math.random() * 200;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        return (
          <motion.div
            key={i}
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{ 
              x: x, 
              y: y, 
              scale: [0, 1, 0.5], 
              opacity: [0, 1, 0],
              rotate: Math.random() * 360
            }}
            transition={{ 
              duration: 2 + Math.random(), 
              ease: "easeOut",
              delay: Math.random() * 0.2
            }}
            className="absolute w-12 h-12"
          >
            <Lottie 
              animationData={heartData}
              loop={true}
            />
          </motion.div>
        );
      })}
    </div>
  );
};
