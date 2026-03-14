import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Camera, Video, Heart, Save, Share2 } from 'lucide-react';
import { getNoteForDay } from '../constants';
import { Memory } from '../types';

interface NoteScreenProps {
  day: number;
  memory?: Memory;
  onSaveMemory: (memory: Memory) => void;
  onBack: () => void;
  isLocked: boolean;
  key?: string;
}

export const NoteScreen = ({ day, memory, onSaveMemory, onBack, isLocked }: NoteScreenProps) => {
  const [image, setImage] = useState<string | undefined>(memory?.image);
  const [video, setVideo] = useState<string | undefined>(memory?.video);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSaveMemory({
      day,
      image,
      video,
      note: getNoteForDay(day),
      createdAt: new Date().toISOString()
    });
    
    setShowConfirmation(true);
    
    setTimeout(() => {
      onBack();
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-romantic-cream p-6 flex flex-col"
    >
      <header className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-romantic-rose transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-2xl font-serif text-slate-800">Gün {day}</h2>
        <div className="w-10" /> {/* Spacer for centering */}
      </header>

      <div className="flex-1 bg-white rounded-3xl shadow-xl p-8 border border-romantic-pink flex flex-col relative overflow-hidden">
        <div className="absolute top-4 right-4 opacity-10">
          <Heart size={120} fill="#fb7185" />
        </div>

        <div className="relative z-10 flex-1 flex flex-col">
          <div className="mb-8 text-center">
            <span className="inline-block px-4 py-1 bg-romantic-pink text-romantic-rose rounded-full text-sm font-bold mb-4">
              Bugünün Mektubu
            </span>
            <p className="text-2xl font-serif italic text-slate-700 leading-relaxed">
              "{getNoteForDay(day)}"
            </p>
          </div>

          <div className="space-y-6 mt-auto">
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-romantic-pink hover:bg-romantic-pink/30 transition-colors"
              >
                <Camera className="text-romantic-rose mb-2" />
                <span className="text-xs font-medium text-slate-600">Fotoğraf Ekle</span>
                <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageUpload} />
              </button>
              <button 
                onClick={() => videoInputRef.current?.click()}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-romantic-pink hover:bg-romantic-pink/30 transition-colors"
              >
                <Video className="text-romantic-rose mb-2" />
                <span className="text-xs font-medium text-slate-600">Video Ekle</span>
                <input type="file" accept="video/*" className="hidden" ref={videoInputRef} onChange={handleVideoUpload} />
              </button>
            </div>

            <div className="space-y-4">
              {image && (
                <div className="relative rounded-2xl overflow-hidden shadow-md aspect-video bg-slate-100">
                  <img src={image} alt="Memory" className="w-full h-full object-cover" />
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center">
                      <Lock size={32} className="mb-2" />
                      <p className="text-xs font-bold">Bu anı dönüş tarihine kadar kilitli ❤️</p>
                    </div>
                  )}
                </div>
              )}

              {video && (
                <div className="relative rounded-2xl overflow-hidden shadow-md aspect-video bg-slate-100">
                  <video src={video} controls className="w-full h-full object-cover" />
                  {isLocked && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center">
                      <Lock size={32} className="mb-2" />
                      <p className="text-xs font-bold">Bu anı dönüş tarihine kadar kilitli ❤️</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              onClick={handleSave}
              disabled={showConfirmation}
              className={`w-full ${showConfirmation ? 'bg-emerald-500' : 'bg-romantic-rose'} text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors`}
            >
              {showConfirmation ? (
                <>
                  <Heart size={20} fill="white" />
                  Anı Kaydedildi!
                </>
              ) : (
                <>
                  <Save size={20} />
                  Anıyı Kaydet
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
              <Heart size={24} fill="white" className="animate-pulse" />
              <span className="text-lg font-bold">Anı Başarıyla Kaydedildi!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

import { Lock } from 'lucide-react';
