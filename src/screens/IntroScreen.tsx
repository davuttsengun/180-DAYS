import React, { useState } from 'react';
import { UserData } from '../types';
import { motion } from 'motion/react';
import { Heart, Camera, User } from 'lucide-react';

interface IntroScreenProps {
  onComplete: (data: UserData) => void;
  key?: string;
}

export const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const [name, setName] = useState('');
  const [join, setJoin] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [photo, setPhoto] = useState<string | undefined>(undefined);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const calculateRemaining = () => {
    if (!end) return null;
    try {
      const endDate = new Date(end);
      endDate.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diff = endDate.getTime() - today.getTime();
      return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    } catch (e) {
      return null;
    }
  };

  const remainingPreview = calculateRemaining();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && join && start && end) {
      onComplete({ soldierName: name, joinDate: join, startDate: start, endDate: end, soldierPhoto: photo });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-6 bg-romantic-cream"
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 border border-romantic-pink">
        <div className="text-center mb-8">
          <Heart className="mx-auto text-romantic-rose mb-2" size={48} fill="#fb7185" />
          <h1 className="text-3xl font-serif text-slate-800 mb-2">180 Days of Love</h1>
          <p className="text-slate-500 italic">Aşk mesafeleri aşar...</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {remainingPreview !== null && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-romantic-cream/50 p-4 rounded-2xl border border-romantic-pink/30 text-center"
            >
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Hesaplanan Şafak</p>
              <p className="text-3xl font-serif text-romantic-rose font-bold">{remainingPreview} Gün</p>
            </motion.div>
          )}

          <div className="flex flex-col items-center gap-4 py-2">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full border-4 border-romantic-pink overflow-hidden bg-slate-50 flex items-center justify-center shadow-inner">
                {photo ? (
                  <img src={photo} alt="Soldier" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <User size={32} className="text-slate-300" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-romantic-rose text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-rose-600 transition-colors">
                <Camera size={14} />
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Asker Profil Fotoğrafı (Opsiyonel)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Askerin Adı</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink focus:border-romantic-rose outline-none transition-colors"
              placeholder="Canım sevgilim..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Askerlik Başlangıç Tarihi</label>
            <input
              type="date"
              required
              value={join}
              onChange={(e) => setJoin(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink focus:border-romantic-rose outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Gidiş Tarihi</label>
              <input
                type="date"
                required
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink focus:border-romantic-rose outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Dönüş Tarihi</label>
              <input
                type="date"
                required
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink focus:border-romantic-rose outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-romantic-rose text-white font-bold py-4 rounded-xl shadow-lg hover:bg-rose-500 transition-all transform hover:scale-[1.02] active:scale-95"
          >
            Başla ❤️
          </button>
        </form>
      </div>
    </motion.div>
  );
};
