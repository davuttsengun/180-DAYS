
export interface UserData {
  soldierName: string;
  joinDate: string;
  startDate: string;
  endDate: string;
  soldierPhoto?: string;
  lastNotificationDay?: number;
}

export interface Memory {
  day: number;
  image?: string;
  video?: string;
  note: string;
  createdAt: string;
}

export type AppScreen = 'intro' | 'envelope' | 'calendar' | 'note' | 'memories' | 'settings';
