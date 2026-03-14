
export const NotificationService = {
  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return false;
    }

    try {
      // Some browsers use callback, some use promise
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  },

  async sendNotification(title: string, options?: NotificationOptions) {
    if (!('Notification' in window)) return;

    if (Notification.permission !== 'granted') {
      console.warn('Notification permission not granted');
      return;
    }

    try {
      // Try Service Worker first (better for mobile/background)
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        if (registration) {
          await registration.showNotification(title, {
            icon: 'https://cdn-icons-png.flaticon.com/512/1077/1077035.png', // Heart icon
            badge: 'https://cdn-icons-png.flaticon.com/512/1077/1077035.png',
            vibrate: [200, 100, 200],
            ...options
          } as any);
          return;
        }
      }
      
      // Fallback to standard Notification
      new Notification(title, options);
    } catch (error) {
      console.error('Error sending notification:', error);
      // Last resort fallback
      new Notification(title, options);
    }
  }
};
