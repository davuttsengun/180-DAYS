import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Save, Trash2, User, Calendar as CalendarIcon, AlertCircle, Bell, Camera, Image as ImageIcon } from 'lucide-react';
import { UserData } from '../types';
import { NotificationService } from '../services/NotificationService';

interface SettingsScreenProps {
  userData: UserData;
  onUpdate: (data: UserData) => void;
  onReset: () => void;
  onBack: () => void;
  key?: string;
}

export const SettingsScreen = ({ userData, onUpdate, onReset, onBack }: SettingsScreenProps) => {
  const [formData, setFormData] = useState<UserData>({ ...userData });
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [notifStatus, setNotifStatus] = useState<NotificationPermission>(Notification.permission);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, soldierPhoto: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRequestNotif = async () => {
    // Check if in iframe
    if (window.self !== window.top) {
      alert("Bildirim izinleri için lütfen uygulamayı yeni sekmede açın. Tarayıcılar güvenlik nedeniyle iframe içinde bildirim iznine izin vermeyebilir.");
    }

    const granted = await NotificationService.requestPermission();
    setNotifStatus(Notification.permission);
    
    if (granted) {
      NotificationService.sendNotification("Bildirimler Aktif!", {
        body: "Artık her gün yeni bir not için hatırlatma alacaksın. ❤️",
        icon: 'https://cdn-icons-png.flaticon.com/512/1077/1077035.png'
      });
    } else if (Notification.permission === 'denied') {
      alert("Bildirim izinleri reddedildi. Lütfen tarayıcı ayarlarından izin verin.");
    }
  };

  const handleTestNotif = () => {
    NotificationService.sendNotification("Test Bildirimi", {
      body: "Harika! Bildirimler sorunsuz çalışıyor. ❤️",
      icon: 'https://cdn-icons-png.flaticon.com/512/1077/1077035.png'
    });
  };

  const calculateRemaining = () => {
    try {
      const end = new Date(formData.endDate);
      end.setHours(0, 0, 0, 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diff = end.getTime() - today.getTime();
      return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    } catch (e) {
      return 0;
    }
  };

  const remainingPreview = calculateRemaining();

  const handleSave = () => {
    onUpdate(formData);
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-romantic-cream p-6 flex flex-col"
    >
      <header className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-romantic-rose transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-2xl font-serif text-slate-800">Ayarlar</h2>
        <div className="w-10" />
      </header>

      <div className="flex-1 space-y-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-romantic-pink space-y-6">
          <div className="bg-romantic-cream/50 p-4 rounded-2xl border border-romantic-pink/30 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Yeni Şafak Tahmini</p>
            <p className="text-3xl font-serif text-romantic-rose font-bold">{remainingPreview} Gün</p>
          </div>

          <div className="flex flex-col items-center gap-4 py-2">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full border-4 border-romantic-pink overflow-hidden bg-slate-50 flex items-center justify-center shadow-inner">
                {formData.soldierPhoto ? (
                  <img src={formData.soldierPhoto} alt="Soldier" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <User size={48} className="text-slate-300" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-romantic-rose text-white p-2 rounded-full shadow-lg cursor-pointer hover:bg-rose-600 transition-colors">
                <Camera size={18} />
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
              </label>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Asker Profil Fotoğrafı</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
              <User size={16} /> Askerin İsmi
            </label>
            <input
              type="text"
              value={formData.soldierName}
              onChange={(e) => setFormData({ ...formData, soldierName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink/30 focus:border-romantic-rose outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
              <CalendarIcon size={16} /> Askerlik Başlangıç Tarihi
            </label>
            <input
              type="date"
              value={formData.joinDate}
              onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink/30 focus:border-romantic-rose outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
              <CalendarIcon size={16} /> Gidiş Tarihi
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink/30 focus:border-romantic-rose outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
              <CalendarIcon size={16} /> Dönüş Tarihi
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-romantic-pink/30 focus:border-romantic-rose outline-none transition-colors"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-romantic-rose text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-rose-600 transition-colors"
          >
            <Save size={20} />
            Değişiklikleri Kaydet
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border border-romantic-pink space-y-4">
          <h3 className="text-slate-800 font-bold flex items-center gap-2">
            <Bell size={18} className="text-romantic-rose" /> Bildirim Ayarları
          </h3>
          
          {notifStatus === 'granted' ? (
            <button
              onClick={handleTestNotif}
              className="w-full bg-slate-100 text-slate-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
            >
              <Bell size={18} />
              Test Bildirimi Gönder
            </button>
          ) : (
            <button
              onClick={handleRequestNotif}
              className="w-full bg-romantic-rose text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-rose-600 transition-colors shadow-md"
            >
              <Bell size={18} />
              Bildirimleri Etkinleştir
            </button>
          )}
        </div>

        <div className="bg-rose-50 rounded-3xl p-6 border border-rose-100">
          <h3 className="text-rose-800 font-bold mb-2 flex items-center gap-2">
            <AlertCircle size={18} /> Tehlikeli Bölge
          </h3>
          <p className="text-rose-600 text-sm mb-4">
            Tüm verileri ve anıları silmek istiyorsanız aşağıdaki butona basın. Bu işlem geri alınamaz.
          </p>
          
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full bg-white text-rose-600 border border-rose-200 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-rose-100 transition-colors"
            >
              <Trash2 size={18} />
              Sıfırla ve Her Şeyi Sil
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-center text-xs font-bold text-rose-800 uppercase mb-2">Emin misiniz?</p>
              <div className="flex gap-2">
                <button
                  onClick={onReset}
                  className="flex-1 bg-rose-600 text-white font-bold py-3 rounded-xl"
                >
                  Evet, Sil
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 bg-white text-slate-600 border border-slate-200 font-bold py-3 rounded-xl"
                >
                  Vazgeç
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
